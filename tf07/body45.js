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

function gb(t,t0,o={}){liftId(GB_,t,t0,o.col||UK,{h:o.h??7,fa:o.fa??.5,lw:3,flag:o.flag});}
function ru(t,t0,o={}){liftId(RU_,t,t0,o.col||RUC,{h:6,fa:o.fa??.35,lw:2,flag:o.flag});}
function ua(t,t0,o={}){liftId(UA_,t,t0,o.col||YL,{h:5,fa:o.fa??.4,lw:2,flag:o.flag});}
function ringKm(ll,km,t,t0,col,o={}){const a=pr(ll),b=pr([ll[0],ll[1]+km/111]);ring9(ll,Math.hypot(a[0]-b[0],a[1]-b[1]),t,t0,col,o);}
function bottomTag(s,t,t0){if(t>t0)tagLbl(s,W/2,H-150,YL,A(t,t0,.3));}
function sub2(l1,l2,t,t0){if(t<t0)return;ctx.save();ctx.globalAlpha=A(t,t0,.25);ctx.font='600 40px Oswald';ctx.textAlign='center';ctx.textBaseline='middle';const ls=l2?[l1,l2]:[l1];ls.forEach((s,i)=>{const w=ctx.measureText(s).width+36,y=H-(ls.length-i)*62-70;ctx.fillStyle='rgba(0,0,0,.72)';ctx.fillRect(W/2-w/2,y-27,w,54);ctx.fillStyle='#fff';ctx.fillText(s,W/2,y);});ctx.restore();}
// ======================= TF07 MAPS — KALININGRAD / SUWALKI GAP =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',GR='#9aa4b2',UK='#3d8bff',RU_='643',UA_='804',GB_='826',FR_='250',DE_='276',BY_='112',PL_='616',LT_='440',LV_='428',EE_='233',US_='840';
Object.assign(P9,{kal:[20.51,54.71],bal:[19.91,54.65],mos:[37.62,55.75],kyv:[30.52,50.45],war:[21.01,52.23],vil:[25.28,54.69],rig:[24.11,56.95],tal:[24.75,59.44],min:[27.56,53.9],sum:[34.8,50.9],kh:[36.23,49.99],suw:[22.93,54.1],kau:[23.9,54.9],aug:[22.98,53.84],kri:[31.71,53.71],rud:[25.09,54.39],lon:[-0.13,51.5],par:[2.35,48.86],cri:[34.1,44.95],spb:[30.3,59.94],t1:[22.79,54.36],t2:[23.50,53.94],bia:[23.16,53.13],aly:[24.05,54.4],laz:[23.52,54.23],ber:[13.4,52.52],pab:[25.76,54.98]});
function ru(t,t0,o={}){liftId(RU_,t,t0,o.col||RUC,{h:6,fa:o.fa??.35,lw:2,flag:o.flag});}
function ua(t,t0,o={}){liftId(UA_,t,t0,o.col||YL,{h:5,fa:o.fa??.4,lw:2,flag:o.flag});}
function by(t,t0,o={}){liftId(BY_,t,t0,o.col||'#ff7a3c',{h:6,fa:o.fa??.4,lw:2,flag:o.flag});}
function pl(t,t0,o={}){liftId(PL_,t,t0,o.col||NB,{h:6,fa:o.fa??.4,lw:2,flag:o.flag});}
function lt(t,t0,o={}){liftId(LT_,t,t0,o.col||NB,{h:6,fa:o.fa??.45,lw:2,flag:o.flag});}
function balt(t,t0,o={}){lt(t,t0,o);liftId(LV_,t,t0+.15,o.col||NB,{h:6,fa:o.fa??.45,lw:2,flag:o.flag?'flag_lv':null});liftId(EE_,t,t0+.3,o.col||NB,{h:6,fa:o.fa??.45,lw:2,flag:o.flag?'flag_ee':null});}
function kal(t,t0,o={}){liftKal(t,t0,o);}
function gapBand(t,t0,col){neon([P9.t1,P9.t2],t,t0,.6,col||YL,{w:8});}
function ringKm(ll,km,t,t0,col,o={}){const a=pr(ll),b=pr([ll[0],ll[1]+km/111]);ring9(ll,Math.hypot(a[0]-b[0],a[1]-b[1]),t,t0,col,o);}
function bottomTag(s,t,t0){if(t>t0)tagLbl(s,W/2,H-150,YL,A(t,t0,.3));}
const RAIL=[P9.mos,[32.05,54.78],P9.min,P9.vil,P9.kau,[22.0,54.65],P9.kal],SEA=[P9.spb,[28.3,59.75],[24.0,59.75],[21.0,58.0],[19.6,55.6],P9.bal];
const VIA=[P9.war,P9.bia,P9.aug,P9.suw,[23.3,54.35],P9.kau],RLY=[P9.bia,[22.36,53.83],P9.suw,[23.45,54.36],P9.kau],VA2=[P9.vil,P9.aly,P9.laz,P9.aug];
const ESH1=[[19.6,54.36],[20.5,54.42],[21.5,54.37],P9.t1],ESH2=[P9.t2,[23.9,53.2],[23.6,52.7],[23.7,52.1],[23.6,51.6]];
const BDL=[[27.9,59.35],[27.4,58.0],[27.7,57.5],[28.1,56.6],[27.0,55.85],[26.6,55.7],[26.0,54.9],[24.4,53.9],P9.t2],BDL2=[P9.t1,[22.0,55.07],[21.3,55.3]];
// ---- HOOK ----
// ---- PART 1 ----
// ---- PART 2 ----
// ---- PART 3 ----
// ---- PART 4 ----
// ---- PART 5 ----
// ---- PART 6 ----
// ---- PART 7 ----
// ---- PART 8 ----
// ---- PART 9 ----

Object.assign(V,{bf3:['foot/tf07/bf3.mp4','Baltic Fleet ships put to sea, Zapad-2021 (archive) · Russian MoD'],us4:['foot/tf07/us4.mp4','U.S. 1st Infantry Division soldiers arrive at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],us9:['foot/tf07/us9.mp4','U.S. 1st Infantry Division soldiers arrive at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],hl1:['foot/tf07/hl1.mp4','Putin\'s year-end news conference, Moscow, 10 Dec 2026 · Kremlin'],hl2:['foot/tf07/hl2.mp4','Putin\'s year-end news conference, Moscow, 10 Dec 2026 · Kremlin'],hl3:['foot/tf07/hl3.mp4','Putin\'s year-end news conference, Moscow, 10 Dec 2026 · Kremlin'],kc7:['foot/tf07/kc7.mp4','Kaliningrad, formerly Königsberg (archive, 2022) · Vladimir Timofeev (monitoring)'],kv1:['foot/tf07/kv1.mp4','The Kremlin at night (archive, 2014 · illustrative) · Studiya38 (monitoring)'],kc1:['foot/tf07/kc1.mp4','Kaliningrad, formerly Königsberg (archive, 2022) · Vladimir Timofeev (monitoring)'],kd2:['foot/tf07/kd2.mp4','Kneiphof island and Königsberg Cathedral, Kaliningrad (archive, Dec 2020) · ProfAV (monitoring)'],kd1:['foot/tf07/kd1.mp4','Kneiphof island and Königsberg Cathedral, Kaliningrad (archive, Dec 2020) · ProfAV (monitoring)'],kc3:['foot/tf07/kc3.mp4','Kaliningrad, formerly Königsberg (archive, 2022) · Vladimir Timofeev (monitoring)'],ca1:['foot/tf07/ca1.mp4','Vladimir Putin, year-end news conference, Moscow, 10 Dec 2026 · Kremlin'],zl1:['foot/tf07/zl1.mp4','Volodymyr Zelensky, video address, 10 Dec 2026 · Office of the President of Ukraine'],zl2:['foot/tf07/zl2.mp4','Volodymyr Zelensky, video address, 10 Dec 2026 · Office of the President of Ukraine'],zl3:['foot/tf07/zl3.mp4','Volodymyr Zelensky, video address, 10 Dec 2026 · Office of the President of Ukraine'],il1:['foot/tf07/il1.mp4','Il-76 military transport flights (archive, 2021 · illustrative) · Russian MoD'],il7:['foot/tf07/il7.mp4','Il-76 military transport flights (archive, 2021 · illustrative) · Russian MoD'],il2:['foot/tf07/il2.mp4','Il-76 military transport flights (archive, 2021 · illustrative) · Russian MoD'],il4:['foot/tf07/il4.mp4','Il-76 military transport flights (archive, 2021 · illustrative) · Russian MoD'],an1:['foot/tf07/an1.mp4','An-124 transport flights (archive, 2020 · illustrative) · Russian MoD'],iw2:['foot/tf07/iw2.mp4','Il-76 transport landing (archive, 2020 · illustrative) · Russian MoD'],kc11:['foot/tf07/kc11.mp4','Kaliningrad, formerly Königsberg (archive, 2022) · Vladimir Timofeev (monitoring)'],kc9:['foot/tf07/kc9.mp4','Kaliningrad, formerly Königsberg (archive, 2022) · Vladimir Timofeev (monitoring)'],dr3:['foot/tf07/dr3.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],cv2:['foot/tf07/cv2.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],kc5:['foot/tf07/kc5.mp4','Kaliningrad, formerly Königsberg (archive, 2022) · Vladimir Timofeev (monitoring)'],kd3:['foot/tf07/kd3.mp4','Kneiphof island and Königsberg Cathedral, Kaliningrad (archive, Dec 2020) · ProfAV (monitoring)'],kd6:['foot/tf07/kd6.mp4','Kneiphof island and Königsberg Cathedral, Kaliningrad (archive, Dec 2020) · ProfAV (monitoring)'],ru1:['foot/tf07/ru1.mp4','Kaliningrad army corps, motor-rifle exercise (archive, Mar 2020) · Russian MoD'],ru5:['foot/tf07/ru5.mp4','Kaliningrad army corps, motor-rifle exercise (archive, Mar 2020) · Russian MoD'],cv5:['foot/tf07/cv5.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],cv13:['foot/tf07/cv13.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],sh2:['foot/tf07/sh2.mp4','Exercise Iron Wolf, Suwalki corridor defence (archive, 2017) · Lithuanian MoD'],kc4:['foot/tf07/kc4.mp4','Kaliningrad, formerly Königsberg (archive, 2022) · Vladimir Timofeev (monitoring)'],kc6:['foot/tf07/kc6.mp4','Kaliningrad, formerly Königsberg (archive, 2022) · Vladimir Timofeev (monitoring)'],kc8:['foot/tf07/kc8.mp4','Kaliningrad, formerly Königsberg (archive, 2022) · Vladimir Timofeev (monitoring)'],kc10:['foot/tf07/kc10.mp4','Kaliningrad, formerly Königsberg (archive, 2022) · Vladimir Timofeev (monitoring)'],kc2:['foot/tf07/kc2.mp4','Kaliningrad, formerly Königsberg (archive, 2022) · Vladimir Timofeev (monitoring)'],kd4:['foot/tf07/kd4.mp4','Kneiphof island and Königsberg Cathedral, Kaliningrad (archive, Dec 2020) · ProfAV (monitoring)'],kd8:['foot/tf07/kd8.mp4','Kneiphof island and Königsberg Cathedral, Kaliningrad (archive, Dec 2020) · ProfAV (monitoring)'],kd9:['foot/tf07/kd9.mp4','Kneiphof island and Königsberg Cathedral, Kaliningrad (archive, Dec 2020) · ProfAV (monitoring)'],kd7:['foot/tf07/kd7.mp4','Kneiphof island and Königsberg Cathedral, Kaliningrad (archive, Dec 2020) · ProfAV (monitoring)'],bf1:['foot/tf07/bf1.mp4','Baltic Fleet ships put to sea, Zapad-2021 (archive) · Russian MoD'],bf2:['foot/tf07/bf2.mp4','Baltic Fleet ships put to sea, Zapad-2021 (archive) · Russian MoD'],pd4:['foot/tf07/pd4.mp4','Victory Day parade in Kaliningrad, with Iskander and S-400 (archive, Jun 2020) · Russian MoD'],pd6:['foot/tf07/pd6.mp4','Victory Day parade in Kaliningrad, with Iskander and S-400 (archive, Jun 2020) · Russian MoD'],pd12:['foot/tf07/pd12.mp4','Victory Day parade in Kaliningrad, with Iskander and S-400 (archive, Jun 2020) · Russian MoD'],pd10:['foot/tf07/pd10.mp4','Victory Day parade in Kaliningrad, with Iskander and S-400 (archive, Jun 2020) · Russian MoD'],pd9:['foot/tf07/pd9.mp4','Victory Day parade in Kaliningrad, with Iskander and S-400 (archive, Jun 2020) · Russian MoD'],bt10:['foot/tf07/bt10.mp4','Bal / Bastion coastal missile training, Kaliningrad region (archive, Mar 2018) · Russian MoD'],bt5:['foot/tf07/bt5.mp4','Bal / Bastion coastal missile training, Kaliningrad region (archive, Mar 2018) · Russian MoD'],bw4:['foot/tf07/bw4.mp4','Baltic Fleet corvettes firing in the Baltic Sea (archive, 2019) · Russian MoD'],bw5:['foot/tf07/bw5.mp4','Baltic Fleet corvettes firing in the Baltic Sea (archive, 2019) · Russian MoD'],kd10:['foot/tf07/kd10.mp4','Kneiphof island and Königsberg Cathedral, Kaliningrad (archive, Dec 2020) · ProfAV (monitoring)'],tn2:['foot/tf07/tn2.mp4','Kaliningrad–Moscow train in Lithuania (archive, Jun 2023) · monitoring'],tn3:['foot/tf07/tn3.mp4','Kaliningrad–Moscow train in Lithuania (archive, Jun 2023) · monitoring'],tn1:['foot/tf07/tn1.mp4','Kaliningrad–Moscow train in Lithuania (archive, Jun 2023) · monitoring'],tr1:['foot/tf07/tr1.mp4','Russian transit trains crossing Lithuania (archive, 2021) · SemaforFilm (monitoring)'],tr2:['foot/tf07/tr2.mp4','Russian transit trains crossing Lithuania (archive, 2021) · SemaforFilm (monitoring)'],tn4:['foot/tf07/tn4.mp4','Kaliningrad–Moscow train in Lithuania (archive, Jun 2023) · monitoring'],bf6:['foot/tf07/bf6.mp4','Baltic Fleet ships put to sea, Zapad-2021 (archive) · Russian MoD'],tr3:['foot/tf07/tr3.mp4','Russian transit trains crossing Lithuania (archive, 2021) · SemaforFilm (monitoring)'],sf2:['foot/tf07/sf2.mp4','S-400 live firing, Ashuluk range (archive, 2020 · not Kaliningrad) · Russian MoD'],bw1:['foot/tf07/bw1.mp4','Baltic Fleet corvettes firing in the Baltic Sea (archive, 2019) · Russian MoD'],rt1:['foot/tf07/rt1.mp4','Kaliningrad army corps, tactical exercise, Dobrovolsky range (archive, 2018) · Russian MoD'],rt2:['foot/tf07/rt2.mp4','Kaliningrad army corps, tactical exercise, Dobrovolsky range (archive, 2018) · Russian MoD'],ru2:['foot/tf07/ru2.mp4','Kaliningrad army corps, motor-rifle exercise (archive, Mar 2020) · Russian MoD'],ru3:['foot/tf07/ru3.mp4','Kaliningrad army corps, motor-rifle exercise (archive, Mar 2020) · Russian MoD'],ru11:['foot/tf07/ru11.mp4','Kaliningrad army corps, motor-rifle exercise (archive, Mar 2020) · Russian MoD'],rt3:['foot/tf07/rt3.mp4','Kaliningrad army corps, tactical exercise, Dobrovolsky range (archive, 2018) · Russian MoD'],rt6:['foot/tf07/rt6.mp4','Kaliningrad army corps, tactical exercise, Dobrovolsky range (archive, 2018) · Russian MoD'],ru4:['foot/tf07/ru4.mp4','Kaliningrad army corps, motor-rifle exercise (archive, Mar 2020) · Russian MoD'],kd5:['foot/tf07/kd5.mp4','Kneiphof island and Königsberg Cathedral, Kaliningrad (archive, Dec 2020) · ProfAV (monitoring)'],se1:['foot/tf07/se1.mp4','Russian drone crews launch UAVs, Zapad-2021 (archive) · Russian MoD'],ru6:['foot/tf07/ru6.mp4','Kaliningrad army corps, motor-rifle exercise (archive, Mar 2020) · Russian MoD'],ru9:['foot/tf07/ru9.mp4','Kaliningrad army corps, motor-rifle exercise (archive, Mar 2020) · Russian MoD'],rt5:['foot/tf07/rt5.mp4','Kaliningrad army corps, tactical exercise, Dobrovolsky range (archive, 2018) · Russian MoD'],rt9:['foot/tf07/rt9.mp4','Kaliningrad army corps, tactical exercise, Dobrovolsky range (archive, 2018) · Russian MoD'],rt8:['foot/tf07/rt8.mp4','Kaliningrad army corps, tactical exercise, Dobrovolsky range (archive, 2018) · Russian MoD'],rt7:['foot/tf07/rt7.mp4','Kaliningrad army corps, tactical exercise, Dobrovolsky range (archive, 2018) · Russian MoD'],rt10:['foot/tf07/rt10.mp4','Kaliningrad army corps, tactical exercise, Dobrovolsky range (archive, 2018) · Russian MoD'],se6:['foot/tf07/se6.mp4','Russian drone crews launch UAVs, Zapad-2021 (archive) · Russian MoD'],ru7:['foot/tf07/ru7.mp4','Kaliningrad army corps, motor-rifle exercise (archive, Mar 2020) · Russian MoD'],ru12:['foot/tf07/ru12.mp4','Kaliningrad army corps, motor-rifle exercise (archive, Mar 2020) · Russian MoD'],kv5:['foot/tf07/kv5.mp4','The Kremlin at night (archive, 2014 · illustrative) · Studiya38 (monitoring)'],rt11:['foot/tf07/rt11.mp4','Kaliningrad army corps, tactical exercise, Dobrovolsky range (archive, 2018) · Russian MoD'],ru10:['foot/tf07/ru10.mp4','Kaliningrad army corps, motor-rifle exercise (archive, Mar 2020) · Russian MoD'],ru8:['foot/tf07/ru8.mp4','Kaliningrad army corps, motor-rifle exercise (archive, Mar 2020) · Russian MoD'],kv3:['foot/tf07/kv3.mp4','The Kremlin at night (archive, 2014 · illustrative) · Studiya38 (monitoring)'],kv2:['foot/tf07/kv2.mp4','The Kremlin at night (archive, 2014 · illustrative) · Studiya38 (monitoring)'],kv4:['foot/tf07/kv4.mp4','The Kremlin at night (archive, 2014 · illustrative) · Studiya38 (monitoring)'],se9:['foot/tf07/se9.mp4','Russian drone crews launch UAVs, Zapad-2021 (archive) · Russian MoD'],se2:['foot/tf07/se2.mp4','Russian drone crews launch UAVs, Zapad-2021 (archive) · Russian MoD'],se3:['foot/tf07/se3.mp4','Russian drone crews launch UAVs, Zapad-2021 (archive) · Russian MoD'],rt4:['foot/tf07/rt4.mp4','Kaliningrad army corps, tactical exercise, Dobrovolsky range (archive, 2018) · Russian MoD'],se8:['foot/tf07/se8.mp4','Russian drone crews launch UAVs, Zapad-2021 (archive) · Russian MoD'],se7:['foot/tf07/se7.mp4','Russian drone crews launch UAVs, Zapad-2021 (archive) · Russian MoD'],se4:['foot/tf07/se4.mp4','Russian drone crews launch UAVs, Zapad-2021 (archive) · Russian MoD'],se5:['foot/tf07/se5.mp4','Russian drone crews launch UAVs, Zapad-2021 (archive) · Russian MoD'],sg1:['foot/tf07/sg1.mp4','Exercise Brave Griffin 26-II in the Suwalki corridor, Sep 2026 · Lithuanian Army'],sg3:['foot/tf07/sg3.mp4','Exercise Brave Griffin 26-II in the Suwalki corridor, Sep 2026 · Lithuanian Army'],lm1:['foot/tf07/lm1.mp4','Press conference after Lithuania\'s State Defence Council, Vilnius, 14 Dec 2026 · LRT'],lm2:['foot/tf07/lm2.mp4','Press conference after Lithuania\'s State Defence Council, Vilnius, 14 Dec 2026 · LRT'],sg2:['foot/tf07/sg2.mp4','Exercise Brave Griffin 26-II in the Suwalki corridor, Sep 2026 · Lithuanian Army'],sh7:['foot/tf07/sh7.mp4','Exercise Iron Wolf, Suwalki corridor defence (archive, 2017) · Lithuanian MoD'],sg8:['foot/tf07/sg8.mp4','Exercise Brave Griffin 26-II in the Suwalki corridor, Sep 2026 · Lithuanian Army'],cc1:['foot/tf07/cc1.mp4','Deividas Matulionis after the State Defence Council, Vilnius, 14 Dec 2026 · Delfi (monitoring)'],sg9:['foot/tf07/sg9.mp4','Exercise Brave Griffin 26-II in the Suwalki corridor, Sep 2026 · Lithuanian Army'],sh5:['foot/tf07/sh5.mp4','Exercise Iron Wolf, Suwalki corridor defence (archive, 2017) · Lithuanian MoD'],sg4:['foot/tf07/sg4.mp4','Exercise Brave Griffin 26-II in the Suwalki corridor, Sep 2026 · Lithuanian Army'],kn1:['foot/tf07/kn1.mp4','Robertas Kaunas, Lithuanian defence minister, Rūdninkai, 1 Dec 2026 · Lithuanian MoD'],kn2:['foot/tf07/kn2.mp4','Robertas Kaunas, Lithuanian defence minister, Rūdninkai, 1 Dec 2026 · Lithuanian MoD'],sg5:['foot/tf07/sg5.mp4','Exercise Brave Griffin 26-II in the Suwalki corridor, Sep 2026 · Lithuanian Army'],sg10:['foot/tf07/sg10.mp4','Exercise Brave Griffin 26-II in the Suwalki corridor, Sep 2026 · Lithuanian Army'],sg7:['foot/tf07/sg7.mp4','Exercise Brave Griffin 26-II in the Suwalki corridor, Sep 2026 · Lithuanian Army'],sh6:['foot/tf07/sh6.mp4','Exercise Iron Wolf, Suwalki corridor defence (archive, 2017) · Lithuanian MoD'],sg6:['foot/tf07/sg6.mp4','Exercise Brave Griffin 26-II in the Suwalki corridor, Sep 2026 · Lithuanian Army'],sh10:['foot/tf07/sh10.mp4','Exercise Iron Wolf, Suwalki corridor defence (archive, 2017) · Lithuanian MoD'],kn3:['foot/tf07/kn3.mp4','Robertas Kaunas, Lithuanian defence minister, Rūdninkai, 1 Dec 2026 · Lithuanian MoD'],sh1:['foot/tf07/sh1.mp4','Exercise Iron Wolf, Suwalki corridor defence (archive, 2017) · Lithuanian MoD'],sh4:['foot/tf07/sh4.mp4','Exercise Iron Wolf, Suwalki corridor defence (archive, 2017) · Lithuanian MoD'],sh12:['foot/tf07/sh12.mp4','Exercise Iron Wolf, Suwalki corridor defence (archive, 2017) · Lithuanian MoD'],sh8:['foot/tf07/sh8.mp4','Exercise Iron Wolf, Suwalki corridor defence (archive, 2017) · Lithuanian MoD'],sh3:['foot/tf07/sh3.mp4','Exercise Iron Wolf, Suwalki corridor defence (archive, 2017) · Lithuanian MoD'],sh9:['foot/tf07/sh9.mp4','Exercise Iron Wolf, Suwalki corridor defence (archive, 2017) · Lithuanian MoD'],sh11:['foot/tf07/sh11.mp4','Exercise Iron Wolf, Suwalki corridor defence (archive, 2017) · Lithuanian MoD'],cr4:['foot/tf07/cr4.mp4','Unmarked Russian troops at Simferopol airport, Crimea (archive, 2014) · AP Archive'],cr2:['foot/tf07/cr2.mp4','Unmarked Russian troops at Simferopol airport, Crimea (archive, 2014) · AP Archive'],pd11:['foot/tf07/pd11.mp4','Victory Day parade in Kaliningrad, with Iskander and S-400 (archive, Jun 2020) · Russian MoD'],cr3:['foot/tf07/cr3.mp4','Unmarked Russian troops at Simferopol airport, Crimea (archive, 2014) · AP Archive'],cr10:['foot/tf07/cr10.mp4','Unmarked Russian troops at Simferopol airport, Crimea (archive, 2014) · AP Archive'],cr8:['foot/tf07/cr8.mp4','Unmarked Russian troops at Simferopol airport, Crimea (archive, 2014) · AP Archive'],cr5:['foot/tf07/cr5.mp4','Unmarked Russian troops at Simferopol airport, Crimea (archive, 2014) · AP Archive'],pd8:['foot/tf07/pd8.mp4','Victory Day parade in Kaliningrad, with Iskander and S-400 (archive, Jun 2020) · Russian MoD'],cr1:['foot/tf07/cr1.mp4','Unmarked Russian troops at Simferopol airport, Crimea (archive, 2014) · AP Archive'],pd3:['foot/tf07/pd3.mp4','Victory Day parade in Kaliningrad, with Iskander and S-400 (archive, Jun 2020) · Russian MoD'],pd7:['foot/tf07/pd7.mp4','Victory Day parade in Kaliningrad, with Iskander and S-400 (archive, Jun 2020) · Russian MoD'],pd5:['foot/tf07/pd5.mp4','Victory Day parade in Kaliningrad, with Iskander and S-400 (archive, Jun 2020) · Russian MoD'],pd2:['foot/tf07/pd2.mp4','Victory Day parade in Kaliningrad, with Iskander and S-400 (archive, Jun 2020) · Russian MoD'],cr9:['foot/tf07/cr9.mp4','Unmarked Russian troops at Simferopol airport, Crimea (archive, 2014) · AP Archive'],cr6:['foot/tf07/cr6.mp4','Unmarked Russian troops at Simferopol airport, Crimea (archive, 2014) · AP Archive'],cb1:['foot/tf07/cb1.mp4','Vladimir Putin, year-end news conference, Moscow, 10 Dec 2026 · Kremlin'],cr7:['foot/tf07/cr7.mp4','Unmarked Russian troops at Simferopol airport, Crimea (archive, 2014) · AP Archive'],pd1:['foot/tf07/pd1.mp4','Victory Day parade in Kaliningrad, with Iskander and S-400 (archive, Jun 2020) · Russian MoD'],dr5:['foot/tf07/dr5.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],dr7:['foot/tf07/dr7.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],dr9:['foot/tf07/dr9.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],dr14:['foot/tf07/dr14.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],bo11:['foot/tf07/bo11.mp4','Belarusian Iskander unit, nuclear-deployment drill, 20 May 2026 · Belarus MoD'],by1:['foot/tf07/by1.mp4','Oreshnik system placed on combat duty in Belarus, Dec 2025 · VoenTV / Belarus MoD'],cv3:['foot/tf07/cv3.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],by7:['foot/tf07/by7.mp4','Oreshnik system placed on combat duty in Belarus, Dec 2025 · VoenTV / Belarus MoD'],cv7:['foot/tf07/cv7.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],cv6:['foot/tf07/cv6.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],cv10:['foot/tf07/cv10.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],cv9:['foot/tf07/cv9.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],on5:['foot/tf07/on5.mp4','Launches shown during the Russia–Belarus nuclear drill, May 2026 · Belarus MoD'],by3:['foot/tf07/by3.mp4','Oreshnik system placed on combat duty in Belarus, Dec 2025 · VoenTV / Belarus MoD'],bo6:['foot/tf07/bo6.mp4','Belarusian Iskander unit, nuclear-deployment drill, 20 May 2026 · Belarus MoD'],bl2:['foot/tf07/bl2.mp4','Belarusian troops, readiness check (archive, 2025) · VoenTV / Belarus MoD'],on1:['foot/tf07/on1.mp4','Launches shown during the Russia–Belarus nuclear drill, May 2026 · Belarus MoD'],bo2:['foot/tf07/bo2.mp4','Belarusian Iskander unit, nuclear-deployment drill, 20 May 2026 · Belarus MoD'],by2:['foot/tf07/by2.mp4','Oreshnik system placed on combat duty in Belarus, Dec 2025 · VoenTV / Belarus MoD'],by5:['foot/tf07/by5.mp4','Oreshnik system placed on combat duty in Belarus, Dec 2025 · VoenTV / Belarus MoD'],bo1:['foot/tf07/bo1.mp4','Belarusian Iskander unit, nuclear-deployment drill, 20 May 2026 · Belarus MoD'],bo4:['foot/tf07/bo4.mp4','Belarusian Iskander unit, nuclear-deployment drill, 20 May 2026 · Belarus MoD'],bx2:['foot/tf07/bx2.mp4','Exercise of Belarus\'s Western Operational Command, Sep 2026 · VoenTV / Belarus MoD'],bx4:['foot/tf07/bx4.mp4','Exercise of Belarus\'s Western Operational Command, Sep 2026 · VoenTV / Belarus MoD'],et8:['foot/tf07/et8.mp4','East Shield obstacles near Goldap, Poland · monitoring'],es1:['foot/tf07/es1.mp4','East Shield: dragon\'s teeth and anti-tank ditch, Poland · monitoring'],gb1:['foot/tf07/gb1.mp4','Bundeswehr soldiers of the brigade for Lithuania · Bundeswehr'],ge5:['foot/tf07/ge5.mp4','German army engineers building East Shield fortifications in Poland · Bundeswehr'],rd1:['foot/tf07/rd1.mp4','Construction of the Rūdninkai base, Lithuania (archive, 2025) · Lithuanian MoD'],rd6:['foot/tf07/rd6.mp4','Construction of the Rūdninkai base, Lithuania (archive, 2025) · Lithuanian MoD'],rd2:['foot/tf07/rd2.mp4','Construction of the Rūdninkai base, Lithuania (archive, 2025) · Lithuanian MoD'],rd5:['foot/tf07/rd5.mp4','Construction of the Rūdninkai base, Lithuania (archive, 2025) · Lithuanian MoD'],es5:['foot/tf07/es5.mp4','East Shield: dragon\'s teeth and anti-tank ditch, Poland · monitoring'],uc2:['foot/tf07/uc2.mp4','NATO troops at Bemowo Piskie, near Suwalki, Poland, Jan 2026 · NATO / DVIDS'],bd5:['foot/tf07/bd5.mp4','Baltic Defence Line works, Setomaa, Estonia · monitoring'],et7:['foot/tf07/et7.mp4','East Shield obstacles near Goldap, Poland · monitoring'],cd1:['foot/tf07/cd1.mp4','Boris Pistorius at Rūdninkai, Lithuania, 1 Dec 2026 · BTB-concept (monitoring)'],gb3:['foot/tf07/gb3.mp4','Bundeswehr soldiers of the brigade for Lithuania · Bundeswehr'],gb4:['foot/tf07/gb4.mp4','Bundeswehr soldiers of the brigade for Lithuania · Bundeswehr'],gb5:['foot/tf07/gb5.mp4','Bundeswehr soldiers of the brigade for Lithuania · Bundeswehr'],ut3:['foot/tf07/ut3.mp4','5-4 Cavalry armour unloaded at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],dt9:['foot/tf07/dt9.mp4','Concrete anti-tank obstacles at an East Shield depot, Poland · monitoring'],es8:['foot/tf07/es8.mp4','East Shield: dragon\'s teeth and anti-tank ditch, Poland · monitoring'],et9:['foot/tf07/et9.mp4','East Shield obstacles near Goldap, Poland · monitoring'],dt1:['foot/tf07/dt1.mp4','Concrete anti-tank obstacles at an East Shield depot, Poland · monitoring'],dt11:['foot/tf07/dt11.mp4','Concrete anti-tank obstacles at an East Shield depot, Poland · monitoring'],dt10:['foot/tf07/dt10.mp4','Concrete anti-tank obstacles at an East Shield depot, Poland · monitoring'],ut2:['foot/tf07/ut2.mp4','5-4 Cavalry armour unloaded at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],es3:['foot/tf07/es3.mp4','East Shield: dragon\'s teeth and anti-tank ditch, Poland · monitoring'],us13:['foot/tf07/us13.mp4','U.S. 1st Infantry Division soldiers arrive at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],et4:['foot/tf07/et4.mp4','East Shield obstacles near Goldap, Poland · monitoring'],dt7:['foot/tf07/dt7.mp4','Concrete anti-tank obstacles at an East Shield depot, Poland · monitoring'],us1:['foot/tf07/us1.mp4','U.S. 1st Infantry Division soldiers arrive at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],us2:['foot/tf07/us2.mp4','U.S. 1st Infantry Division soldiers arrive at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],us8:['foot/tf07/us8.mp4','U.S. 1st Infantry Division soldiers arrive at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],us3:['foot/tf07/us3.mp4','U.S. 1st Infantry Division soldiers arrive at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],ut1:['foot/tf07/ut1.mp4','5-4 Cavalry armour unloaded at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],ut4:['foot/tf07/ut4.mp4','5-4 Cavalry armour unloaded at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],ut5:['foot/tf07/ut5.mp4','5-4 Cavalry armour unloaded at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],uc1:['foot/tf07/uc1.mp4','NATO troops at Bemowo Piskie, near Suwalki, Poland, Jan 2026 · NATO / DVIDS'],uc9:['foot/tf07/uc9.mp4','NATO troops at Bemowo Piskie, near Suwalki, Poland, Jan 2026 · NATO / DVIDS'],bd6:['foot/tf07/bd6.mp4','Baltic Defence Line works, Setomaa, Estonia · monitoring'],dt4:['foot/tf07/dt4.mp4','Concrete anti-tank obstacles at an East Shield depot, Poland · monitoring'],es7:['foot/tf07/es7.mp4','East Shield: dragon\'s teeth and anti-tank ditch, Poland · monitoring'],dt3:['foot/tf07/dt3.mp4','Concrete anti-tank obstacles at an East Shield depot, Poland · monitoring'],et2:['foot/tf07/et2.mp4','East Shield obstacles near Goldap, Poland · monitoring'],dt6:['foot/tf07/dt6.mp4','Concrete anti-tank obstacles at an East Shield depot, Poland · monitoring'],us6:['foot/tf07/us6.mp4','U.S. 1st Infantry Division soldiers arrive at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],ge6:['foot/tf07/ge6.mp4','German army engineers building East Shield fortifications in Poland · Bundeswehr'],ge3:['foot/tf07/ge3.mp4','German army engineers building East Shield fortifications in Poland · Bundeswehr'],et3:['foot/tf07/et3.mp4','East Shield obstacles near Goldap, Poland · monitoring'],bd1:['foot/tf07/bd1.mp4','Baltic Defence Line works, Setomaa, Estonia · monitoring'],es4:['foot/tf07/es4.mp4','East Shield: dragon\'s teeth and anti-tank ditch, Poland · monitoring'],es9:['foot/tf07/es9.mp4','East Shield: dragon\'s teeth and anti-tank ditch, Poland · monitoring'],et6:['foot/tf07/et6.mp4','East Shield obstacles near Goldap, Poland · monitoring'],cv11:['foot/tf07/cv11.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],cv14:['foot/tf07/cv14.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],dt12:['foot/tf07/dt12.mp4','Concrete anti-tank obstacles at an East Shield depot, Poland · monitoring'],lt6:['foot/tf07/lt6.mp4','Latvian anti-mobility obstacles on the border (archive, 2024) · Latvian Army'],us5:['foot/tf07/us5.mp4','U.S. 1st Infantry Division soldiers arrive at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],cv4:['foot/tf07/cv4.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],cv1:['foot/tf07/cv1.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],dr8:['foot/tf07/dr8.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],dr6:['foot/tf07/dr6.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],il5:['foot/tf07/il5.mp4','Il-76 military transport flights (archive, 2021 · illustrative) · Russian MoD'],il3:['foot/tf07/il3.mp4','Il-76 military transport flights (archive, 2021 · illustrative) · Russian MoD'],us11:['foot/tf07/us11.mp4','U.S. 1st Infantry Division soldiers arrive at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],dr10:['foot/tf07/dr10.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],ut7:['foot/tf07/ut7.mp4','5-4 Cavalry armour unloaded at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],dr2:['foot/tf07/dr2.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],ut10:['foot/tf07/ut10.mp4','5-4 Cavalry armour unloaded at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],dr13:['foot/tf07/dr13.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],il6:['foot/tf07/il6.mp4','Il-76 military transport flights (archive, 2021 · illustrative) · Russian MoD'],ut9:['foot/tf07/ut9.mp4','5-4 Cavalry armour unloaded at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],dr1:['foot/tf07/dr1.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],ut6:['foot/tf07/ut6.mp4','5-4 Cavalry armour unloaded at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],ut8:['foot/tf07/ut8.mp4','5-4 Cavalry armour unloaded at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],us12:['foot/tf07/us12.mp4','U.S. 1st Infantry Division soldiers arrive at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],us7:['foot/tf07/us7.mp4','U.S. 1st Infantry Division soldiers arrive at Pabradė, Lithuania, 9 Nov 2026 · DVIDS'],es6:['foot/tf07/es6.mp4','East Shield: dragon\'s teeth and anti-tank ditch, Poland · monitoring'],cv12:['foot/tf07/cv12.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],es2:['foot/tf07/es2.mp4','East Shield: dragon\'s teeth and anti-tank ditch, Poland · monitoring'],dr4:['foot/tf07/dr4.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],by8:['foot/tf07/by8.mp4','Oreshnik system placed on combat duty in Belarus, Dec 2025 · VoenTV / Belarus MoD'],by6:['foot/tf07/by6.mp4','Oreshnik system placed on combat duty in Belarus, Dec 2025 · VoenTV / Belarus MoD'],bo8:['foot/tf07/bo8.mp4','Belarusian Iskander unit, nuclear-deployment drill, 20 May 2026 · Belarus MoD'],bl4:['foot/tf07/bl4.mp4','Belarusian troops, readiness check (archive, 2025) · VoenTV / Belarus MoD'],by4:['foot/tf07/by4.mp4','Oreshnik system placed on combat duty in Belarus, Dec 2025 · VoenTV / Belarus MoD'],bo3:['foot/tf07/bo3.mp4','Belarusian Iskander unit, nuclear-deployment drill, 20 May 2026 · Belarus MoD'],bo5:['foot/tf07/bo5.mp4','Belarusian Iskander unit, nuclear-deployment drill, 20 May 2026 · Belarus MoD'],by9:['foot/tf07/by9.mp4','Oreshnik system placed on combat duty in Belarus, Dec 2025 · VoenTV / Belarus MoD'],bo9:['foot/tf07/bo9.mp4','Belarusian Iskander unit, nuclear-deployment drill, 20 May 2026 · Belarus MoD'],bo7:['foot/tf07/bo7.mp4','Belarusian Iskander unit, nuclear-deployment drill, 20 May 2026 · Belarus MoD'],bo10:['foot/tf07/bo10.mp4','Belarusian Iskander unit, nuclear-deployment drill, 20 May 2026 · Belarus MoD'],bl5:['foot/tf07/bl5.mp4','Belarusian troops, readiness check (archive, 2025) · VoenTV / Belarus MoD'],dr12:['foot/tf07/dr12.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)'],cv8:['foot/tf07/cv8.mp4','U.S. convoy crossing the Suwalki Gap into Lithuania (archive, Feb 2022) · DVIDS'],dr11:['foot/tf07/dr11.mp4','Via Baltica (S61) near Suwalki, Poland (archive, 2019) · DroneUp.pl (monitoring)']});
B('Russia Is Reinforcing Kaliningrad','bf3',0.1,(t,l,s)=>{dim(.08);});
B('NATO Is Racing To Hold','us4',0.1,(t,l,s)=>{dim(.08);});
B('A 65km Gap','us9',0.1,(t,l,s)=>{dim(.08);});
B('On the tenth of December, in a hall in Moscow,','hl1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('Vladimir Putin sat down for his end-of-year news conference.','hl2',0.1,(t,l,s)=>{dim(.08);});
B('of year news','hl3',0.1,(t,l,s)=>{dim(.08);});
B('Hours of questions.','kc7',0.1,(t,l,s)=>{dim(.08);});
B('And in the middle of them, one promise','kv1',0.1,(t,l,s)=>{dim(.08);});
S('about a small piece of Russia that doesn\'t touch Russia at all.',[27,55.5,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.3});kal(t,s.t0+.5);pl(t,s.t0+.9,{fa:.25});lt(t,s.t0+.9,{fa:.25});pin9(P9.kal,'KALININGRAD',t,s.t0+1.2,RUC,{dy:-56});pin9(P9.mos,'MOSCOW',t,s.t0+1.4,'#ffffff',{dy:-50});ruler(P9.kal,[28.0,55.7],'NO LAND LINK',t,s.t0+1.8,YL);},{sx:[[0,'whoosh_long',-20]]});
B('Kaliningrad.','kc1',0.1,(t,l,s)=>{dim(.08);chip('KALININGRAD',0,330,t,s.t0+0.4,C.red);});
B('Putin said Russia would strengthen its military posture','kd2',0.1,(t,l,s)=>{dim(.08);});
B('posture for the','kd1',0.1,(t,l,s)=>{dim(.08);});
B('He would not say with what.','kc3',0.1,(t,l,s)=>{dim(.08);});
B('We will strengthen the military component for the defence of Kaliningrad.','ca1',0.1,(t,l,s)=>{dim(.08);if(t<s.t0+4.5)sub2('"We will strengthen the military component','for the defence of Kaliningrad.',t,s.t0+.2);else sub2('Assets will be deployed there that, I hope, will not allow anyone','even to think about plans to annex Kaliningrad."',t,s.t0+4.5);});
B('That same day, in Kyiv, Volodymyr Zelensky went much further.','zl1',0.1,(t,l,s)=>{dim(.08);});
B('zelensky went much','zl2',0.1,(t,l,s)=>{dim(.08);});
B('Citing Ukraine\'s military intelligence,','zl3',0.1,(t,l,s)=>{dim(.08);});
S('he said Russia had about three thousand troops in Kaliningrad,',[20.9,54.75,7.6,8.0],(t,l,s)=>{kal(t,s.t0);pin9(P9.kal,'KALININGRAD',t,s.t0+.4,RUC,{dy:-60});bigLbl('≈3,000 TROOPS',[20.7,55.25],t,s.t0+.9,{size:84});if(t>s.t0+3.6)bigLbl('→ 40,000+ PLANNED',[20.7,54.25],t,s.t0+3.6,{size:84});bottomTag('ZELENSKY, CITING UKRAINIAN MILITARY INTELLIGENCE · 10 DEC 2026',t,s.t0+1.6);});
B('And over the next few days, open-source trackers','il1',0.1,(t,l,s)=>{dim(.08);});
B('began counting russian','il7',0.1,(t,l,s)=>{dim(.08);});
B('planes landing in','il2',0.1,(t,l,s)=>{dim(.08);});
B('Il-76s.','il4',0.1,(t,l,s)=>{dim(.08);});
B('An-124s.','an1',0.1,(t,l,s)=>{dim(.08);});
B('More of them, they said, than usual.','iw2',0.1,(t,l,s)=>{dim(.08);});
S('Kaliningrad sits wedged between two NATO countries,',[21.5,54.6,6.0,6.3],(t,l,s)=>{kal(t,s.t0);pl(t,s.t0+.4,{flag:'flag_pl'});lt(t,s.t0+.7,{flag:'flag_lt'});pin9(P9.kal,'KALININGRAD',t,s.t0+.3,RUC,{dy:-56});bottomTag('POLAND · LITHUANIA · BALTIC SEA',t,s.t0+1.6);});
S('And just to its east lies a strip of farmland,',[23.15,54.15,8.2,8.6],(t,l,s)=>{kal(t,s.t0,{h:10});by(t,s.t0+.3,{flag:'flag_by'});pl(t,s.t0+.5,{fa:.2});lt(t,s.t0+.5,{fa:.2});ruler(P9.t1,P9.t2,'≈65 KM',t,s.t0+1.0,YL);pin9(P9.suw,'SUWALKI',t,s.t0+1.6,'#ffffff',{dy:-46});bottomTag('KALININGRAD (RUSSIA) ↔ BELARUS',t,s.t0+2.0);});
B('kaliningrad on the other russia\'s','kc11',0.1,(t,l,s)=>{dim(.08);});
B('russia\'s ally belarus','kc9',0.1,(t,l,s)=>{dim(.08);});
S('Through the middle run the roads and the railway',[23.5,56.0,5.0,5.3],(t,l,s)=>{balt(t,s.t0,{flag:true});pl(t,s.t0+.3,{fa:.25});kal(t,s.t0+.2,{h:8});by(t,s.t0+.2,{fa:.25});neon(VIA,t,s.t0+.9,1.6,YL,{w:6});gapBand(t,s.t0+2.2,RUC);bottomTag('THE ONLY LAND ROUTE FROM NATO TO THE BALTIC STATES',t,s.t0+2.0);});
B('It is called the','dr3',0.1,(t,l,s)=>{dim(.08);chip('THE SUWALKI GAP',0,330,t,s.t0+0.4,C.amber);});
B('And NATO planners have worried about it for years.','cv2',0.1,(t,l,s)=>{dim(.08);});
B('So two questions hang over the Baltic tonight.','kc5',0.1,(t,l,s)=>{dim(.08);});
B('Question one:','kd3',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('really building an','kd6',0.1,(t,l,s)=>{dim(.08);});
B('and if it is, where are the soldiers coming from?','ru1',0.1,(t,l,s)=>{dim(.08);});
B('soldiers coming from','ru5',0.1,(t,l,s)=>{dim(.08);});
B('And question two:','cv5',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('to close those','cv13',0.1,(t,l,s)=>{dim(.08);});
B('could NATO hold them?','sh2',0.1,(t,l,s)=>{dim(.08);});
B('The answer to the first question turns out to be stranger than the headlines.','kc4',0.1,(t,l,s)=>{dim(.08);});
B('out to be','kc6',0.1,(t,l,s)=>{dim(.08);});
B('Let\'s start with the place itself.','kc8',0.1,(t,l,s)=>{dim(.08);});
B('Kaliningrad is about the size of Northern Ireland,','kc10',0.1,(t,l,s)=>{dim(.08);tag('1 · THE FORTRESS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('ireland with around','kc2',0.1,(t,l,s)=>{dim(.08);});
S('Until 1945 it was the German city of',[20.51,54.71,8.0,8.4],(t,l,s)=>{kal(t,s.t0,{h:10});pin9(P9.kal,'KÖNIGSBERG',t,s.t0+.4,'#ffffff',{dy:-60});if(t>s.t0+2.6)pin9(P9.kal,'KALININGRAD',t,s.t0+2.6,RUC,{dy:60});bottomTag('GERMAN UNTIL 1945 · SOVIET FROM 1945 · RUSSIAN FROM 1991',t,s.t0+1.4);});
B('and when the Soviet Union collapsed, it was left cut off:','kd4',0.1,(t,l,s)=>{dim(.08);});
B('it was left','kd8',0.1,(t,l,s)=>{dim(.08);});
S('a Russian territory with no land connection to Russia.',[26,55.3,4.9,5.2],(t,l,s)=>{ru(t,s.t0,{fa:.3});kal(t,s.t0+.3);by(t,s.t0+.5,{fa:.3});lt(t,s.t0+.5,{fa:.3});ruler(P9.kal,[31.0,55.9],'NO LAND LINK',t,s.t0+1.0,YL);bottomTag('CUT OFF SINCE 1991',t,s.t0+1.8);});
B('For Moscow, that isolation is the whole point.','kd9',0.1,(t,l,s)=>{dim(.08);});
B('is the whole','kd7',0.1,(t,l,s)=>{dim(.08);});
B('Kaliningrad is the headquarters of Russia\'s Baltic Fleet,','bf1',0.1,(t,l,s)=>{dim(.08);});
B('at the port of Baltiysk.','bf2',0.1,(t,l,s)=>{dim(.08);});
S('Since 2018, Russia has kept nuclear-capable Iskander missiles there permanently.',[20.5,54.7,7.4,7.8],(t,l,s)=>{kal(t,s.t0);icon3('flagw_iskander',P9.kal,120,t,s.t0+.5,{});pin9(P9.bal,'BALTIYSK · BALTIC FLEET HQ',t,s.t0+.9,'#ffffff',{dy:-56});bottomTag('ISKANDER · PERMANENT SINCE 2018',t,s.t0+1.4);});
S('From Kaliningrad, those missiles can reach Warsaw, Vilnius and Riga.',[21.8,54.4,5.0,5.3],(t,l,s)=>{kal(t,s.t0);ringKm(P9.kal,500,t,s.t0+.4,RUC,{dash:[14,10]});pin9(P9.war,'WARSAW',t,s.t0+1.0,'#ffffff',{dy:-50});pin9(P9.vil,'VILNIUS',t,s.t0+1.3,'#ffffff',{dy:-50});pin9(P9.rig,'RIGA',t,s.t0+1.6,'#ffffff',{dy:-50});bottomTag('ISKANDER RANGE ≈ 500 KM',t,s.t0+1.9);});
B('Western analysts have long called it a fortress','pd4',0.1,(t,l,s)=>{dim(.08);});
B('a forward base built to make NATO think twice.','pd6',0.1,(t,l,s)=>{dim(.08);});
B('nato think twice','pd12',0.1,(t,l,s)=>{dim(.08);});
B('Alongside the Iskanders, Russia keeps long-range S-400 air defences','pd10',0.1,(t,l,s)=>{dim(.08);});
B('long range s-400','pd9',0.1,(t,l,s)=>{dim(.08);});
B('and Bastion coastal anti-ship missiles there.','bt10',0.1,(t,l,s)=>{dim(.08);});
B('anti ship missiles','bt5',0.1,(t,l,s)=>{dim(.08);});
S('Together they form what military planners call a bubble:',[19.5,55.0,5.0,5.3],(t,l,s)=>{kal(t,s.t0);ringKm(P9.kal,400,t,s.t0+.4,NB,{});ringKm(P9.kal,300,t,s.t0+.9,YL,{dash:[12,9]});icon3('flagw_radar_dish',P9.kal,80,t,s.t0+.6,{});bottomTag('A2/AD "BUBBLE" · S-400 (UP TO ≈400 KM) · BASTION (≈300 KM)',t,s.t0+1.5);});
B('an area where NATO aircraft and ships would struggle to operate','bw4',0.1,(t,l,s)=>{dim(.08);});
B('to operate in','bw5',0.1,(t,l,s)=>{dim(.08);});
B('And the fortress has a weakness.','kd10',0.1,(t,l,s)=>{dim(.08);});
S('Because it has no land link to Russia, much of what Kaliningrad needs arrives by rail through Lithuania,',[26,56.3,5.0,5.3],(t,l,s)=>{ru(t,s.t0,{fa:.25});kal(t,s.t0+.2);by(t,s.t0+.3,{fa:.25});lt(t,s.t0+.3,{flag:'flag_lt'});mover('flagw_train',RAIL,t,s.t0+.7,3.0,YL,{L:70});mover('flagw_cargo_ship',SEA,t,s.t0+2.4,3.0,NB,{L:70});bottomTag('RAIL VIA BELARUS & LITHUANIA · OR BY SEA',t,s.t0+1.6);});
B('In June 2022, Lithuania began stopping EU-sanctioned goods on that rail route.','tn2',0.1,(t,l,s)=>{dim(.08);});
B('lithuania began stopping','tn3',0.1,(t,l,s)=>{dim(.08);});
B('goods on that','tn1',0.1,(t,l,s)=>{dim(.08);});
B('Moscow called it a blockade and threatened a response,','tr1',0.1,(t,l,s)=>{dim(.08);});
B('and threatened a','tr2',0.1,(t,l,s)=>{dim(.08);});
B('until the European Union issued guidance','tn4',0.1,(t,l,s)=>{dim(.08);});
B('that let most','bf6',0.1,(t,l,s)=>{dim(.08);});
B('For Russia, it was a reminder of how easily its exclave could be squeezed.','tr3',0.1,(t,l,s)=>{dim(.08);});
B('its exclave could','sf2',0.1,(t,l,s)=>{dim(.08);});
B('But here is the part that rarely makes the headlines.','bw1',0.1,(t,l,s)=>{dim(.08);});
B('A fortress needs a garrison,','rt1',0.1,(t,l,s)=>{dim(.08);});
B('and Kaliningrad\'s garrison went to war.','rt2',0.1,(t,l,s)=>{dim(.08);});
B('According to Zelensky, Russia sent troops from Kaliningrad to fight in Ukraine','ru2',0.1,(t,l,s)=>{dim(.08);});
B('from kaliningrad to','ru3',0.1,(t,l,s)=>{dim(.08);});
B('during the full','ru11',0.1,(t,l,s)=>{dim(.08);});
B('The ground units based there belong to Russia\'s 11th Army Corps.','rt3',0.1,(t,l,s)=>{dim(.08);chip('11TH ARMY CORPS',0,330,t,s.t0+0.4,C.red);});
B('russia\'s 11th army','rt6',0.1,(t,l,s)=>{dim(.08);});
B('And those units didn\'t stay home.','ru4',0.1,(t,l,s)=>{dim(.08);});
B('Which brings us to the detail that changes this story.','kd5',0.1,(t,l,s)=>{dim(.08);tag('2 · THE SOLDIERS COMING HOME',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('changes this story','se1',0.1,(t,l,s)=>{dim(.08);});
B('On December thirteenth, a Russian military blog called Severny Kanal,','ru6',0.1,(t,l,s)=>{dim(.08);});
B('military blog called','ru9',0.1,(t,l,s)=>{dim(.08);});
S('which covers Russia\'s Northern Grouping of Forces in Ukraine, posted a list.',[34.6,51.0,6.0,6.3],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua'});ru(t,s.t0+.2,{fa:.3});pin9(P9.sum,'SUMY',t,s.t0+.6,YL,{dy:-50});pin9(P9.kh,'KHARKIV',t,s.t0+.9,YL,{dy:-50});pingsIn([34.2,50.3,36.6,51.4],8,t,s.t0+1.1,RUC,24,.15);bottomTag('"SEVERNY KANAL" · 13 DEC 2026 · RUSSIA\'S NORTHERN GROUPING',t,s.t0+1.6);});
B('It said personnel from the 7th Motorized Rifle Regiment','rt5',0.1,(t,l,s)=>{dim(.08);chip('7TH MOTORIZED RIFLE REGIMENT',0,330,t,s.t0+0.4,C.red);});
B('and the 20th Separate Reconnaissance Battalion','rt9',0.1,(t,l,s)=>{dim(.08);chip('20TH SEPARATE RECON BATTALION',0,330,t,s.t0+0.4,C.red);});
B('were being sent','rt8',0.1,(t,l,s)=>{dim(.08);});
B('A day later, it added more:','rt7',0.1,(t,l,s)=>{dim(.08);});
B('a self-propelled howitzer battalion,','rt10',0.1,(t,l,s)=>{dim(.08);});
B('drone crews,','se6',0.1,(t,l,s)=>{dim(.08);});
B('and soldiers from other units.','ru7',0.1,(t,l,s)=>{dim(.08);});
S('The Institute for the Study of War, a Washington think tank, looked at those names.',[28,53,4.9,5.2],(t,l,s)=>{kal(t,s.t0);ua(t,s.t0+.2,{fa:.35});pin9(P9.kal,'7TH REGT · 20TH RECON BN',t,s.t0+.6,RUC,{dy:-56});pin9(P9.sum,'?',t,s.t0+1.0,YL,{dy:-50});bottomTag('ISW: "CANNOT VERIFY THE CLAIMS"',t,s.t0+1.4);});
B('But it noticed something.','ru12',0.1,(t,l,s)=>{dim(.08);});
S('The 7th Regiment and the 20th Battalion are units permanently based in Kaliningrad.',[28,53,4.9,5.2],(t,l,s)=>{kal(t,s.t0);ua(t,s.t0+.1,{fa:.35});ru(t,s.t0+.1,{fa:.2});pin9(P9.kal,'HOME BASE',t,s.t0+.4,RUC,{dy:-50});neon([P9.kal,[27,53.2],P9.sum],t,s.t0+.9,1.6,RUC,{w:5});pin9(P9.sum,'SUMY',t,s.t0+2.4,YL,{dy:-50});pin9(P9.kh,'KHARKIV',t,s.t0+2.7,YL,{dy:-50});bottomTag('ISW: FOUGHT IN SUMY & KHARKIV REGIONS IN RECENT MONTHS',t,s.t0+2.6);});
B('northern ukraine in the sumy','kv5',0.1,(t,l,s)=>{dim(.08);});
B('and kharkiv regions','rt11',0.1,(t,l,s)=>{dim(.08);});
B('In other words, if this is true,','ru10',0.1,(t,l,s)=>{dim(.08);});
B('russia isn\'t building','ru8',0.1,(t,l,s)=>{dim(.08);});
B('kaliningrad out of','kv3',0.1,(t,l,s)=>{dim(.08);});
S('It is bringing Kaliningrad\'s own soldiers home from the front.',[28,53,4.9,5.2],(t,l,s)=>{kal(t,s.t0);ua(t,s.t0+.1,{fa:.35});ru(t,s.t0+.1,{fa:.2});mover('flagw_truck',[P9.sum,[30,53.6],[24,54.6],P9.kal],t,s.t0+.5,2.4,YL,{L:70});bottomTag('NOT A NEW ARMY · THE OLD GARRISON COMING HOME?',t,s.t0+1.4);});
B('And that creates a problem Moscow cannot easily solve.','kv2',0.1,(t,l,s)=>{dim(.08);});
B('cannot easily solve','kv4',0.1,(t,l,s)=>{dim(.08);});
S('ISW\'s assessment, published on December fifteenth,',[28,53,4.9,5.2],(t,l,s)=>{kal(t,s.t0);ua(t,s.t0+.1,{fa:.35});ru(t,s.t0+.1,{fa:.25});bigLbl('40,000 SPARE TROOPS?',[28,55.6],t,s.t0+.6,{size:96});bottomTag('ISW, 15 DEC 2026: "VERY LIKELY" NOT AVAILABLE',t,s.t0+1.4);});
S('So a buildup of that size would have to come out of the war in Ukraine',[30,52.5,4.9,5.2],(t,l,s)=>{kal(t,s.t0);ua(t,s.t0+.1,{flag:'flag_ua'});ru(t,s.t0+.1,{fa:.25});pin9(P9.kh,'NORTHERN FRONT',t,s.t0+.5,YL,{dy:-50});neon([P9.kh,[30,53.5],[24,54.6],P9.kal],t,s.t0+.9,1.8,RUC,{w:5,dash:[14,9]});ping(P9.kh,t,s.t0+2.4,YL,50);bottomTag('RISK: UKRAINIAN COUNTERATTACKS IN THE NORTH (ISW)',t,s.t0+2.4);});
B('Every battalion that goes to the Baltic','se9',0.1,(t,l,s)=>{dim(.08);});
B('is a battalion that isn\'t holding a line near Kharkiv.','se2',0.1,(t,l,s)=>{dim(.08);});
B('a line near','se3',0.1,(t,l,s)=>{dim(.08);});
B('ISW was careful to add','rt4',0.1,(t,l,s)=>{dim(.08);});
B('yet independently observed','se8',0.1,(t,l,s)=>{dim(.08);});
B('redeployment out of','se7',0.1,(t,l,s)=>{dim(.08);});
B('And a Russian commentator, Aleksey Ramm,','se4',0.1,(t,l,s)=>{dim(.08);});
B('ramm writing in','se5',0.1,(t,l,s)=>{dim(.08);});
B('rossiyskaya gazeta dismissed','kv5',0.1,(t,l,s)=>{dim(.08);});
B('dismissed the forty-thousand figure altogether.','kv4',0.1,(t,l,s)=>{dim(.08);});
B('In his view, Moscow is only upgrading the 11th Corps to a full army','rt9',0.1,(t,l,s)=>{dim(.08);});
B('the 11th corps','rt6',0.1,(t,l,s)=>{dim(.08);});
B('a change of structure, not a flood of new soldiers.','rt11',0.1,(t,l,s)=>{dim(.08);});
B('a flood of','rt8',0.1,(t,l,s)=>{dim(.08);});
B('So who is right?','kc7',2.02,(t,l,s)=>{dim(.08);});
B('The country with the most to lose has an answer.','sg1',0.1,(t,l,s)=>{dim(.08);tag('3 · THE VIEW FROM VILNIUS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('And it is not the one you might expect.','sg3',0.1,(t,l,s)=>{dim(.08);});
B('On December fourteenth, after a meeting of Lithuania\'s State Defence Council,','lm1',0.1,(t,l,s)=>{dim(.08);});
B('of lithuania\'s state','lm2',0.1,(t,l,s)=>{dim(.08);});
B('the president\'s chief national security adviser, Deividas Matulionis,','sg2',0.1,(t,l,s)=>{dim(.08);});
B('deividas matulionis was','sh7',0.1,(t,l,s)=>{dim(.08);});
B('forty thousand in','sg8',0.1,(t,l,s)=>{dim(.08);});
B('In fact, there are no such numbers.','cc1',0.1,(t,l,s)=>{dim(.08);sub2('"In fact, there are no such numbers.','Perhaps in the long term there could be."',t,s.t0+0.2);});
B('He said there had been some increase in Russian troop numbers,','sg9',0.1,(t,l,s)=>{dim(.08);});
B('but that lithuania\'s','sh5',0.1,(t,l,s)=>{dim(.08);});
B('not show a','sg4',0.1,(t,l,s)=>{dim(.08);});
B('Lithuania\'s defence minister, Robertas Kaunas, went further.','kn1',0.1,(t,l,s)=>{dim(.08);});
B('robertas kaunas went','kn2',0.1,(t,l,s)=>{dim(.08);});
S('He said the number of Russian military transport flights into Kaliningrad this year',[23.5,55.6,6.0,6.3],(t,l,s)=>{kal(t,s.t0);lt(t,s.t0+.2,{flag:'flag_lt'});mover('flagw_plane',[[30.5,57.5],[26,56.2],P9.kal],t,s.t0+.5,2.2,'#ffffff',{L:70});bigLbl('≈ SAME AS LAST YEAR',[24.2,57.0],t,s.t0+1.4,{size:84});bottomTag('ROBERTAS KAUNAS: MILITARY TRANSPORT FLIGHTS INTO KALININGRAD',t,s.t0+1.2);});
B('That is remarkable.','sg5',0.1,(t,l,s)=>{dim(.08);});
S('The NATO country that borders Kaliningrad',[22.5,55.0,6.0,6.3],(t,l,s)=>{kal(t,s.t0);lt(t,s.t0+.3,{flag:'flag_lt'});pin9(P9.vil,'VILNIUS',t,s.t0+.8,'#ffffff',{dy:-50});ruler(P9.kal,P9.vil,'≈300 KM',t,s.t0+1.2,YL);bottomTag('FIRST IN THE LINE OF FIRE · "CALM DOWN"',t,s.t0+1.8);});
B('And Lithuania is not a country that takes Russia lightly.','sg10',0.1,(t,l,s)=>{dim(.08);});
B('that takes russia','sg7',0.1,(t,l,s)=>{dim(.08);});
S('In May this year, after drone incursions and airspace incidents,',[25.28,54.69,8.0,8.4],(t,l,s)=>{lt(t,s.t0,{fa:.3});by(t,s.t0+.2,{fa:.3});pin9(P9.vil,'VILNIUS',t,s.t0+.5,YL,{dy:-56});ring9(P9.vil,90,t,s.t0+.9,RUC,{dash:[12,9]});icon3('flagw_drone',[26.2,54.4],80,t,s.t0+1.2,{});bottomTag('20 MAY 2026 · AIR ALERT · RESIDENTS TOLD TO SHELTER',t,s.t0+1.6);});
B('children to safety when lithuania','sh6',0.1,(t,l,s)=>{dim(.08);});
B('When Lithuania says it doesn\'t see the numbers,','sg6',0.1,(t,l,s)=>{dim(.08);});
B('it is not','sh10',0.1,(t,l,s)=>{dim(.08);});
B('But Lithuania didn\'t say there was no threat.','kn3',0.1,(t,l,s)=>{dim(.08);});
B('Matulionis said the risk of a direct invasion is low,','sh1',0.1,(t,l,s)=>{dim(.08);});
B('is low while','sh4',0.1,(t,l,s)=>{dim(.08);});
B('hybrid warfare has','sh12',0.1,(t,l,s)=>{dim(.08);});
B('Sabotage.','sg5',2.32,(t,l,s)=>{dim(.08);});
B('Provocations.','sh8',0.1,(t,l,s)=>{dim(.08);});
B('Operations designed to look like they came from someone else.','sh3',0.1,(t,l,s)=>{dim(.08);});
B('This is not just Lithuania\'s situation,','sh9',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('MATULIONIS: "ALL OF EUROPE"',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('said but that','sh11',0.1,(t,l,s)=>{dim(.08);});
B('And that is the key to the whole Kaliningrad story.','cr4',0.1,(t,l,s)=>{dim(.08);tag('4 · THE PRESSURE GAME',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('kaliningrad story it','cr2',0.1,(t,l,s)=>{dim(.08);});
B('It may not be about an invasion at all.','pd11',0.1,(t,l,s)=>{dim(.08);});
B('It may be about pressure.','cr3',0.1,(t,l,s)=>{dim(.08);});
B('Look at what happened in the days before Putin\'s promise.','cr10',0.1,(t,l,s)=>{dim(.08);});
B('putin\'s promise in','cr8',0.1,(t,l,s)=>{dim(.08);});
S('In early December, Russian state media began pushing a story:',[20.51,54.71,6.8,7.1],(t,l,s)=>{kal(t,s.t0);pl(t,s.t0+.2,{fa:.3});lt(t,s.t0+.2,{fa:.3});pingsIn([18.8,54.2,22.6,55.4],6,t,s.t0+.6,NB,24,.2);bigLbl('"BLOCKADE"?',[20.5,55.6],t,s.t0+1.4,{size:96});bottomTag('THE NARRATIVE ON RUSSIAN STATE TV · EARLY DEC 2026',t,s.t0+1.8);});
S('Russian officials pointed to what they called a leaked transcript of a phone call',[18,52,3.6,3.9],(t,l,s)=>{liftId(GB_,t,s.t0,UK,{h:6,fa:.5,lw:3,flag:'flag_gb'});liftId(FR_,t,s.t0+.2,UK,{h:6,fa:.5,lw:3,flag:'flag_fr'});ru(t,s.t0+.2,{fa:.3});neon([P9.lon,[1.5,50.4],P9.par],t,s.t0+.7,.8,'#ffffff',{w:4,dash:[8,8]});icon3('flagw_phone',[0.9,50.2],80,t,s.t0+1.0,{});pin9(P9.kal,'KALININGRAD?',t,s.t0+1.5,RUC,{dy:-50});pin9(P9.cri,'CRIMEA?',t,s.t0+1.8,RUC,{dy:-50});bottomTag('LONDON & PARIS: "AN OBVIOUS FAKE"',t,s.t0+2.4);});
B('kaliningrad and crimea london and','cr5',0.1,(t,l,s)=>{dim(.08);});
B('London and Paris called the transcript an obvious fake.','pd8',0.1,(t,l,s)=>{dim(.08);});
B('an obvious fake','cr1',0.1,(t,l,s)=>{dim(.08);});
B('But the story did its job.','pd3',0.1,(t,l,s)=>{dim(.08);});
B('It gave Moscow a reason','pd7',0.1,(t,l,s)=>{dim(.08);});
B('on its own','pd5',0.1,(t,l,s)=>{dim(.08);});
B('to send more forces west.','pd2',0.1,(t,l,s)=>{dim(.08);});
B('And it let Putin present the buildup as defence.','cr9',0.1,(t,l,s)=>{dim(.08);});
B('defence at the','cr6',0.1,(t,l,s)=>{dim(.08);});
B('if Europe really fears an attack from Russia,','cb1',0.1,(t,l,s)=>{dim(.08);sub2('"…if Europe really fears an attack from Russia —','which we are not planning, and have never planned."',t,s.t0+0.2);});
B('There is a pattern here.','cr7',0.1,(t,l,s)=>{dim(.08);});
B('Before the full-scale invasion of Ukraine, Russia built up forces in Crimea','pd1',0.1,(t,l,s)=>{dim(.08);});
B('russia built up','cr4',0.1,(t,l,s)=>{dim(.08);});
B('and said it was defending itself.','cr7',0.1,(t,l,s)=>{dim(.08);});
B('Zelensky made exactly that comparison on December tenth.','cr9',0.1,(t,l,s)=>{dim(.08);});
B('on december tenth','cr2',0.1,(t,l,s)=>{dim(.08);});
B('Whether the comparison holds,','kc1',0.1,(t,l,s)=>{dim(.08);});
B('outside the kremlin','kv1',0.1,(t,l,s)=>{dim(.08);});
B('If you want to know when that question gets answered, subscribe to Terrafile.','kc2',0.1,(t,l,s)=>{dim(.08);});
B('subscribe to terrafile','kc7',0.1,(t,l,s)=>{dim(.08);});
B('follow this as','kc11',0.1,(t,l,s)=>{dim(.08);});
B('Now, to the second question.','dr5',0.1,(t,l,s)=>{dim(.08);tag('5 · THE 65 KM GAP',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Why does NATO lose sleep','dr7',0.1,(t,l,s)=>{dim(.08);});
B('sixty five kilometres','dr9',0.1,(t,l,s)=>{dim(.08);});
B('lithuanian countryside look','dr14',0.1,(t,l,s)=>{dim(.08);});
S('Look at a map of the Baltic states.',[25.5,57.0,5.0,5.3],(t,l,s)=>{balt(t,s.t0,{flag:true});ru(t,s.t0+.6,{fa:.25});by(t,s.t0+.6,{fa:.25});neon(BDL,t,s.t0+1.2,1.8,RUC,{w:6});bottomTag('≈1,400 KM OF LAND BORDER WITH RUSSIA & BELARUS',t,s.t0+1.8);});
S('But their only land connection to the rest of NATO is the narrow strip',[23.0,55.2,5.6,5.9],(t,l,s)=>{balt(t,s.t0,{fa:.35});pl(t,s.t0+.1,{fa:.35});kal(t,s.t0+.2,{h:8});by(t,s.t0+.2,{fa:.3});gapBand(t,s.t0+.8,YL);ping([23.15,54.15],t,s.t0+1.4,YL,60);bottomTag('THE SUWALKI GAP · POLAND–LITHUANIA BORDER',t,s.t0+1.6);});
S('Through that gap run only two major roads and a single railway line.',[23.2,53.9,6.9,7.2],(t,l,s)=>{pl(t,s.t0,{fa:.25});lt(t,s.t0,{fa:.25});kal(t,s.t0+.1,{h:8});by(t,s.t0+.1,{fa:.3});neon(VIA,t,s.t0+.5,1.6,YL,{w:6});neon(RLY,t,s.t0+1.4,1.6,'#ffffff',{w:4,dash:[10,8]});pin9(P9.war,'WARSAW',t,s.t0+.6,'#ffffff',{dy:-46});pin9(P9.kau,'KAUNAS',t,s.t0+2.0,'#ffffff',{dy:-46});if(t>s.t0+4.5)neon(VA2,t,s.t0+4.5,1.4,NB,{w:5,dash:[14,9]});bottomTag('VIA BALTICA (YELLOW) · RAILWAY (WHITE) · VILNIUS–AUGUSTÓW (BLUE)',t,s.t0+2.2);});
B('with kaunas lithuania now wants','bo11',0.1,(t,l,s)=>{dim(.08);});
B('a second route','by1',0.1,(t,l,s)=>{dim(.08);});
B('in poland upgraded','cv3',0.1,(t,l,s)=>{dim(.08);});
B('military traffic as','by7',0.1,(t,l,s)=>{dim(.08);});
B('Everything NATO would need to reinforce the Baltic states by land','cv7',0.1,(t,l,s)=>{dim(.08);});
B('states by land','cv6',0.1,(t,l,s)=>{dim(.08);});
B('fuel ammunition soldiers','cv10',0.1,(t,l,s)=>{dim(.08);});
B('would have to squeeze through it.','cv9',0.1,(t,l,s)=>{dim(.08);});
S('The nightmare scenario is simple.',[23.4,54.3,6.4,6.7],(t,l,s)=>{kal(t,s.t0,{h:10});by(t,s.t0+.1,{flag:'flag_by'});pl(t,s.t0+.1,{fa:.25});balt(t,s.t0+.1,{fa:.3});neon([[21.4,54.6],[22.4,54.35],[23.1,54.15]],t,s.t0+1.0,1.4,RUC,{w:9});neon([[25.0,53.7],[24.0,53.9],[23.2,54.12]],t,s.t0+2.0,1.4,RUC,{w:9});if(t>s.t0+3.6)bigLbl('CUT OFF',[25.6,55.6],t,s.t0+3.6,{size:96});bottomTag('ILLUSTRATIVE SCENARIO',t,s.t0+1.0);});
B('they meet in the middle','on5',0.1,(t,l,s)=>{dim(.08);});
B('the three baltic','by3',0.1,(t,l,s)=>{dim(.08);});
B('reinforcements stuck on','bo6',0.1,(t,l,s)=>{dim(.08);});
B('And Belarus is not a neutral neighbour.','bl2',0.1,(t,l,s)=>{dim(.08);});
S('In 2023, Russia moved tactical nuclear weapons there;',[28,53.6,5.6,5.9],(t,l,s)=>{by(t,s.t0,{flag:'flag_by'});ru(t,s.t0+.2,{fa:.25});icon3('flagw_nuke',[28.0,53.4],100,t,s.t0+.7,{});bottomTag('2023 · RUSSIAN TACTICAL NUCLEAR WEAPONS IN BELARUS · LUKASHENKO: "SEVERAL DOZEN"',t,s.t0+1.3);});
B('several dozen at the end','on1',0.1,(t,l,s)=>{dim(.08);});
S('At the end of 2025, Russia deployed its nuclear-capable Oreshnik missile system to Belarus,',[29.6,53.8,6.4,6.7],(t,l,s)=>{by(t,s.t0,{flag:'flag_by'});ru(t,s.t0+.2,{fa:.25});pin9(P9.kri,'KRICHEV · FORMER AIRFIELD',t,s.t0+.6,RUC,{dy:-60});icon3('flagw_launcher_truck',P9.kri,100,t,s.t0+1.0,{});pin9(P9.min,'MINSK',t,s.t0+1.3,'#ffffff',{dy:50});bottomTag('ORESHNIK · ON COMBAT DUTY IN BELARUS · DEC 2025',t,s.t0+1.6);});
B('the country russia says the','bo2',0.1,(t,l,s)=>{dim(.08);});
B('Russia says the missile can carry a nuclear or a conventional warhead,','by2',0.1,(t,l,s)=>{dim(.08);});
B('or a conventional','by5',0.1,(t,l,s)=>{dim(.08);});
S('and Belarusian officials say it can strike targets up to five thousand kilometres away.',[16,52,3.6,3.9],(t,l,s)=>{by(t,s.t0,{flag:'flag_by'});pin9(P9.kri,'KRICHEV',t,s.t0+.3,RUC,{dy:-50});neon([P9.kri,[16,55],P9.lon],t,s.t0+.6,1.4,RUC,{w:4,dash:[12,9]});pin9(P9.lon,'LONDON',t,s.t0+1.6,'#ffffff',{dy:-46});pin9(P9.par,'PARIS',t,s.t0+1.8,'#ffffff',{dy:50});bigLbl('UP TO 5,000 KM?',[18,58.5],t,s.t0+1.2,{size:96});bottomTag('CLAIMED RANGE: UP TO 5,000 KM (BELARUSIAN OFFICIALS)',t,s.t0+1.6);});
B('In May this year, Russia and Belarus held joint drills','bo1',0.1,(t,l,s)=>{dim(.08);});
B('and belarus held','bo2',1.42,(t,l,s)=>{dim(.08);});
B('on deploying tactical nuclear weapons.','bo4',0.1,(t,l,s)=>{dim(.08);});
B('And in September, Belarus held military exercises near its borders','bx2',0.1,(t,l,s)=>{dim(.08);});
B('near its borders','bx4',0.1,(t,l,s)=>{dim(.08);});
S('including areas close to the',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_bm',t,s,'Belarusian mechanized battalion, Brestsky range, 15 Sep 2026 · Belarus MoD');});
S('So the gap isn\'t only about tanks.',[25,54.4,5.4,5.7],(t,l,s)=>{kal(t,s.t0,{h:10});by(t,s.t0+.1,{flag:'flag_by'});gapBand(t,s.t0+.4,YL);icon3('flagw_iskander',P9.kal,90,t,s.t0+.8,{});icon3('flagw_launcher_truck',P9.kri,90,t,s.t0+1.1,{});bottomTag('NUCLEAR-CAPABLE MISSILES ON BOTH SIDES OF THE GAP',t,s.t0+1.6);});
B('That is the threat.','sh8',1.62,(t,l,s)=>{dim(.08);tag('6 · NATO DIGS IN',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Now here is what NATO is doing about it','et8',0.1,(t,l,s)=>{dim(.08);});
B('and it is','es1',0.1,(t,l,s)=>{dim(.08);});
B('The biggest change is German.','gb1',0.1,(t,l,s)=>{dim(.08);});
S('On December first, Germany\'s defence minister, Boris Pistorius, visited the site of a new base',[25.0,54.55,7.8,8.2],(t,l,s)=>{lt(t,s.t0,{flag:'flag_lt'});by(t,s.t0+.2,{fa:.3});pin9(P9.vil,'VILNIUS',t,s.t0+.5,'#ffffff',{dy:-50});pin9(P9.rud,'RUDNINKAI',t,s.t0+.9,YL,{dy:56});ruler(P9.vil,P9.rud,'≈40 KM',t,s.t0+1.3,YL);icon3('flagw_tank',P9.rud,80,t,s.t0+1.6,{});bottomTag('1 DEC 2026 · NEW BASE FOR GERMANY\'S 45TH ARMOURED BRIGADE',t,s.t0+1.8);});
B('about forty kilometres south of','ge5',0.1,(t,l,s)=>{dim(.08);});
B('It is being built for a German tank brigade,','rd1',0.1,(t,l,s)=>{dim(.08);});
B('the 45th armoured','rd6',0.1,(t,l,s)=>{dim(.08);});
B('which will be stationed in Lithuania permanently.','rd2',0.1,(t,l,s)=>{dim(.08);});
B('When it is complete,','rd5',0.1,(t,l,s)=>{dim(.08);chip('4,800 SOLDIERS · 200 CIVILIANS · 2,000 VEHICLES',0,330,t,s.t0+0.4,C.amber);});
B('soldiers and two','es5',0.1,(t,l,s)=>{dim(.08);});
B('with up to','uc2',0.1,(t,l,s)=>{dim(.08);});
B('The bulk of the brigade is due to arrive in the second half of 2027.','bd5',0.1,(t,l,s)=>{dim(.08);});
B('second half of','et7',0.1,(t,l,s)=>{dim(.08);});
B('In a year, Panzerbrigade 45 will be set up in Lithuania,','cd1',0.1,(t,l,s)=>{dim(.08);if(t<s.t0+4.8)sub2('"In a year, Panzerbrigade 45','will be set up in Lithuania —',t,s.t0+.2);else sub2('ready for operations,','ready for combat."',t,s.t0+4.8);});
B('It is the first time since the Second World War','gb3',0.1,(t,l,s)=>{dim(.08);});
B('that Germany has stationed a full combat brigade permanently outside its own borders.','gb4',0.1,(t,l,s)=>{dim(.08);});
B('combat brigade permanently','gb5',0.1,(t,l,s)=>{dim(.08);});
B('outside its own','ut3',0.1,(t,l,s)=>{dim(.08);});
B('And according to Pistorius, about eighty-three percent','dt9',0.1,(t,l,s)=>{dim(.08);chip('83% OF POSTS FILLED',0,330,t,s.t0+0.4,C.amber);});
B('percent of its','es8',0.1,(t,l,s)=>{dim(.08);});
B('most of them','et9',0.1,(t,l,s)=>{dim(.08);});
B('Lithuanians, for their part, want them there.','dt1',0.1,(t,l,s)=>{dim(.08);});
S('In a 2025 survey for the German embassy,',[23.9,55.2,6.4,6.7],(t,l,s)=>{lt(t,s.t0,{flag:'flag_lt'});bigLbl('72% SUPPORT',[23.9,55.4],t,s.t0+.6,{size:110});bottomTag('LITHUANIANS ON STATIONING THE GERMAN BRIGADE · 2025 SURVEY',t,s.t0+1.4);});
B('The cost is not small.','dt11',0.1,(t,l,s)=>{dim(.08);});
B('The first phase of construction,','dt10',0.1,(t,l,s)=>{dim(.08);chip('PHASE 1: €127M+',0,330,t,s.t0+0.4,C.amber);});
B('over one hundred','ut2',0.1,(t,l,s)=>{dim(.08);});
B('is nearly complete','es3',0.1,(t,l,s)=>{dim(.08);});
B('The second phase is estimated at one point three three billion euros.','us13',0.1,(t,l,s)=>{dim(.08);chip('PHASE 2: ≈€1.33BN',0,330,t,s.t0+0.4,C.amber);});
B('estimated at one','et4',0.1,(t,l,s)=>{dim(.08);});
B('three billion euros','dt7',0.1,(t,l,s)=>{dim(.08);});
B('Lithuania is not waiting for Germany.','us1',0.1,(t,l,s)=>{dim(.08);});
B('American troops are there too:','us2',0.1,(t,l,s)=>{dim(.08);});
B('thousand left in','us8',0.1,(t,l,s)=>{dim(.08);});
B('but a new rotation of about a thousand','us3',0.1,(t,l,s)=>{dim(.08);});
B('including an armoured battalion from the U.S. 1st Infantry Division','ut1',0.1,(t,l,s)=>{dim(.08);});
B('us 1st infantry','ut4',0.1,(t,l,s)=>{dim(.08);});
B('arrived in November.','ut5',0.1,(t,l,s)=>{dim(.08);});
B('And then there is Poland, which holds the other side of the gap.','uc1',0.1,(t,l,s)=>{dim(.08);});
B('the other side','uc9',0.1,(t,l,s)=>{dim(.08);});
S('In November 2024, Poland began building what it calls the East Shield',[21.6,53.4,5.6,5.9],(t,l,s)=>{pl(t,s.t0,{flag:'flag_pl'});kal(t,s.t0+.2,{h:8});by(t,s.t0+.2,{fa:.3});neon(ESH1,t,s.t0+.8,1.2,YL,{w:8});neon(ESH2,t,s.t0+1.8,1.6,YL,{w:8});bottomTag('EAST SHIELD · ≈700 KM · SINCE NOV 2024',t,s.t0+2.0);});
B('along its borders with russia\'s','bd6',0.1,(t,l,s)=>{dim(.08);});
B('kaliningrad and with','dt4',0.1,(t,l,s)=>{dim(.08);});
B('Anti-tank ditches.','es7',0.1,(t,l,s)=>{dim(.08);});
B('Concrete barriers.','dt3',0.1,(t,l,s)=>{dim(.08);});
B('Reinforced bunkers.','et2',0.1,(t,l,s)=>{dim(.08);});
B('Surveillance towers and counter-drone systems.','dt6',0.1,(t,l,s)=>{dim(.08);});
B('And German army engineers are working alongside Polish sappers','us6',0.1,(t,l,s)=>{dim(.08);});
B('working alongside polish','ge6',0.1,(t,l,s)=>{dim(.08);});
B('to build fortifications in northern Poland,','ge3',0.1,(t,l,s)=>{dim(.08);});
B('including in the','et3',0.1,(t,l,s)=>{dim(.08);});
S('Estonia, Latvia and Lithuania are building their own version,',[25.5,57.0,5.0,5.3],(t,l,s)=>{balt(t,s.t0,{flag:true});ru(t,s.t0+.4,{fa:.2});by(t,s.t0+.4,{fa:.2});kal(t,s.t0+.4,{h:8});neon(BDL,t,s.t0+.9,2.0,YL,{w:7});neon(BDL2,t,s.t0+2.4,.8,YL,{w:7});bottomTag('THE BALTIC DEFENCE LINE',t,s.t0+1.6);});
B('with bunkers and obstacles along their borders.','bd1',0.1,(t,l,s)=>{dim(.08);});
B('The idea behind all of this is not to build a wall','es4',0.1,(t,l,s)=>{dim(.08);});
B('a wall that','es9',0.1,(t,l,s)=>{dim(.08);});
B('It is to buy time','et6',0.1,(t,l,s)=>{dim(.08);});
B('to slow any attack down long enough for NATO\'s reinforcements to arrive.','cv11',0.1,(t,l,s)=>{dim(.08);});
B('nato\'s reinforcements to','cv14',0.1,(t,l,s)=>{dim(.08);});
B('Analysts sometimes put it this way:','dt12',0.1,(t,l,s)=>{dim(.08);});
B('what matters most','lt6',0.1,(t,l,s)=>{dim(.08);});
B('how fast nato','us5',0.1,(t,l,s)=>{dim(.08);});
B('It is how fast NATO could reopen the corridor if it were ever cut.','cv4',0.1,(t,l,s)=>{dim(.08);});
B('corridor if it','cv1',0.1,(t,l,s)=>{dim(.08);});
B('So let\'s go back to our two questions.','dr8',0.1,(t,l,s)=>{dim(.08);tag('7 · THE ANSWERS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Is Russia building an army in Kaliningrad?','dr6',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('Something is happening.','il5',0.1,(t,l,s)=>{dim(.08);});
B('Putin has promised to strengthen the exclave.','il3',0.1,(t,l,s)=>{dim(.08);});
B('Russian military bloggers are naming units.','us11',0.1,(t,l,s)=>{dim(.08);});
B('And ISW believes Moscow would have to pull soldiers from the war in Ukraine','dr10',0.1,(t,l,s)=>{dim(.08);});
B('to pull soldiers','ut7',0.1,(t,l,s)=>{dim(.08);});
B('do it on','dr2',0.1,(t,l,s)=>{dim(.08);});
B('But the forty-thousand figure comes from Ukraine\'s intelligence,','ut10',0.1,(t,l,s)=>{dim(.08);});
B('comes from ukraine\'s','dr13',0.1,(t,l,s)=>{dim(.08);});
B('and the NATO country next door says it simply doesn\'t see those numbers today.','il6',0.1,(t,l,s)=>{dim(.08);});
B('simply doesn\'t see','ut9',0.1,(t,l,s)=>{dim(.08);});
B('And could NATO hold the gap?','dr1',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('For the first time, NATO is building a real answer on the ground:','ut6',0.1,(t,l,s)=>{dim(.08);});
B('a real answer','ut8',0.1,(t,l,s)=>{dim(.08);});
B('a permanent German brigade,','us12',0.1,(t,l,s)=>{dim(.08);});
B('American rotations,','us7',0.1,(t,l,s)=>{dim(.08);});
B('and fortified lines on both sides of the corridor.','es6',0.1,(t,l,s)=>{dim(.08);});
B('But much of it won\'t be complete until 2027 or later.','cv12',0.1,(t,l,s)=>{dim(.08);});
B('or later until','es2',0.1,(t,l,s)=>{dim(.08);});
B('suwaki gap remains','dr4',0.1,(t,l,s)=>{dim(.08);});
S('the place on the map where NATO is thinnest.',[23.15,54.15,7.4,7.8],(t,l,s)=>{kal(t,s.t0,{h:10});by(t,s.t0,{fa:.35});pl(t,s.t0,{fa:.2});lt(t,s.t0,{fa:.2});gapBand(t,s.t0+.3,RUC);ping([23.15,54.15],t,s.t0+.8,RUC,70);bottomTag('THE SUWALKI GAP',t,s.t0+1.0);});
B('Now, there\'s another side to this, and it deserves a fair hearing.','kd5',0.1,(t,l,s)=>{dim(.08);tag('8 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('it deserves a','kd1',0.1,(t,l,s)=>{dim(.08);});
S('From Moscow\'s point of view, Kaliningrad is the most exposed piece of Russia in Europe,',[20.5,55.0,5.2,5.5],(t,l,s)=>{kal(t,s.t0,{h:12});[[PL_,'flag_pl'],[LT_,'flag_lt'],[LV_,'flag_lv'],[DE_,'flag_de']].forEach(([c,f],i)=>liftId(c,t,s.t0+.4+i*.25,NB,{h:5,fa:.4,lw:2,flag:f}));ringKm(P9.kal,120,t,s.t0+1.6,NB,{dash:[12,9]});bottomTag('MOSCOW\'S VIEW: "ENCIRCLEMENT"',t,s.t0+1.8);});
B('Russia says the German brigade, the East Shield and the Baltic Defence Line','pd9',0.1,(t,l,s)=>{dim(.08);});
B('shield and the','pd12',0.1,(t,l,s)=>{dim(.08);});
B('proof that it','pd6',0.1,(t,l,s)=>{dim(.08);});
B('And Moscow insists it has no intention of attacking anyone.','kv2',0.1,(t,l,s)=>{dim(.08);});
B('of attacking anyone','kv3',0.1,(t,l,s)=>{dim(.08);});
B('There is also a hard military reality that cuts against the nightmare scenario.','ru4',0.1,(t,l,s)=>{dim(.08);});
B('cuts against the','ru5',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s army is still deeply committed in Ukraine.','ru6',0.1,(t,l,s)=>{dim(.08);});
B('committed in ukraine','ru3',0.1,(t,l,s)=>{dim(.08);});
B('Taking troops away from that war to threaten NATO','kc3',0.1,(t,l,s)=>{dim(.08);});
B('nato would weaken','rt1',0.1,(t,l,s)=>{dim(.08);});
B('moscow says matters','rt10',0.1,(t,l,s)=>{dim(.08);});
B('That is exactly the trade-off ISW describes','kc10',0.1,(t,l,s)=>{dim(.08);});
B('and one reason Lithuania\'s military believes','sg7',0.1,(t,l,s)=>{dim(.08);});
B('that raising tension','sg2',0.1,(t,l,s)=>{dim(.08);});
B('may simply benefit','sg8',0.1,(t,l,s)=>{dim(.08);});
B('by unsettling Europe at very little cost.','sh6',0.1,(t,l,s)=>{dim(.08);});
B('very little cost','kd6',0.1,(t,l,s)=>{dim(.08);});
B('So which is it: a real buildup, or a show for the cameras?','by8',0.1,(t,l,s)=>{dim(.08);tag('9 · THREE SIGNALS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('or a show','by6',0.1,(t,l,s)=>{dim(.08);});
B('Here are three signals that will tell us.','bo8',0.1,(t,l,s)=>{dim(.08);});
S('First, the units.',[28,53,4.9,5.2],(t,l,s)=>{kal(t,s.t0);ua(t,s.t0+.1,{fa:.35});ru(t,s.t0+.1,{fa:.2});pin9(P9.sum,'SUMY',t,s.t0+.4,YL,{dy:-50});pin9(P9.kh,'KHARKIV',t,s.t0+.6,YL,{dy:-50});neon([P9.kh,[30,53.5],[24,54.6],P9.kal],t,s.t0+.9,1.8,YL,{w:5,dash:[14,9]});bottomTag('SIGNAL 1 · 7TH REGT · 20TH RECON BN · ARTILLERY LEAVE THE NORTH',t,s.t0+1.2);});
B('northern ukraine for good the','bl4',0.1,(t,l,s)=>{dim(.08);});
B('is real and','by4',0.1,(t,l,s)=>{dim(.08);});
B('front gets a','bo3',0.1,(t,l,s)=>{dim(.08);});
B('Second, the paperwork.','bo5',0.1,(t,l,s)=>{dim(.08);chip('SIGNAL 2',0,330,t,s.t0+0.4,C.amber);});
B('If Moscow formally turns the 11th Army Corps into a full combined-arms army,','by9',0.1,(t,l,s)=>{dim(.08);});
B('corps into a','bo9',0.1,(t,l,s)=>{dim(.08);});
B('that is a long-term commitment, not a one-off headline.','bo7',0.1,(t,l,s)=>{dim(.08);});
B('not a one','bo10',0.1,(t,l,s)=>{dim(.08);});
B('And third, Belarus.','bl5',0.1,(t,l,s)=>{dim(.08);chip('SIGNAL 3',0,330,t,s.t0+0.4,C.amber);});
B('The most dangerous version of this story needs both sides of the gap.','bl4',0.1,(t,l,s)=>{dim(.08);});
B('needs both sides','bl2',0.1,(t,l,s)=>{dim(.08);});
S('Watch Belarusian exercises near the Polish and Lithuanian borders,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_bc',t,s,'Belarus Western Operational Command, border cover, 16 Sep 2026 · Belarus MoD');});
B('and any new Russian forces moving into Belarus.','bl5',0.1,(t,l,s)=>{dim(.08);});
B('forces moving into','ru12',0.1,(t,l,s)=>{dim(.08);});
S('Sixty-five kilometres of fields and forest.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_wg',t,s,'Lake Wigry, in the Suwalki region of Poland · Merlin, CC BY-SA');});
B('Two roads and one railway.','dr12',0.1,(t,l,s)=>{dim(.08);});
B('On one side, a Russian fortress that sent its soldiers to Ukraine','cv8',0.1,(t,l,s)=>{dim(.08);});
B('that sent its','dr11',0.1,(t,l,s)=>{dim(.08);});
B('may now be','kc9',0.1,(t,l,s)=>{dim(.08);});
B('On the other, a German brigade moving east','gb5',0.1,(t,l,s)=>{dim(.08);});
B('east for the','gb1',0.1,(t,l,s)=>{dim(.08);});
B('eighty years so','gb4',0.1,(t,l,s)=>{dim(.08);});
B('So here is my question for you.','kc1',1.6,(t,l,s)=>{dim(.08);});
B('Is Kaliningrad really being turned into a launch pad','pd5',0.1,(t,l,s)=>{dim(.08);});
B('or is Moscow trying to make Europe flinch without firing a shot?','dr13',0.1,(t,l,s)=>{dim(.08);});
B('firing a shot','pd7',0.1,(t,l,s)=>{dim(.08);});
B('And if you want the next deep dive the moment this story moves, subscribe to Terrafile.','kc9',2.57,(t,l,s)=>{dim(.08);});
