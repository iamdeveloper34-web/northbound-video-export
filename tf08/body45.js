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

// ======================= TF08 MAPS — BRITAIN / STORM SHADOW =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',GR='#9aa4b2',UK='#3d8bff',RU_='643',UA_='804',GB_='826',FR_='250',DE_='276',BY_='112',US_='840',CA_='124';
Object.assign(P9,{bry:[34.36,53.24],bryb:[33.9,52.33],mos:[37.62,55.75],lon:[-0.13,51.5],par:[2.35,48.86],kyv:[30.52,50.45],ste:[-0.20,51.90],bol:[-2.43,53.58],bzn:[-1.58,51.75],cri:[34.1,44.95],kal:[20.51,54.71],mia:[-80.19,25.76],ory:[36.07,52.97],yel:[38.50,52.62],yelb:[37.55,50.25],fra:[8.68,50.11],ber:[13.4,52.52],ott:[-75.7,45.42],tor:[-79.38,43.65],dc:[-77.04,38.9],kh:[36.23,49.99],su:[34.8,50.9]});
function gb(t,t0,o={}){liftId(GB_,t,t0,o.col||UK,{h:o.h??7,fa:o.fa??.5,lw:3,flag:o.flag});}
function ru(t,t0,o={}){liftId(RU_,t,t0,o.col||RUC,{h:6,fa:o.fa??.35,lw:2,flag:o.flag});}
function ua(t,t0,o={}){liftId(UA_,t,t0,o.col||YL,{h:5,fa:o.fa??.4,lw:2,flag:o.flag});}
function ringKm(ll,km,t,t0,col,o={}){const a=pr(ll),b=pr([ll[0],ll[1]+km/111]);ring9(ll,Math.hypot(a[0]-b[0],a[1]-b[1]),t,t0,col,o);}
function bottomTag(s,t,t0){if(t>t0)tagLbl(s,W/2,H-150,YL,A(t,t0,.3));}
// ---- HOOK ----
// ---- PART 1 ----
// ---- PART 2 ----
// ---- PART 3 ----
// ---- PART 4 ----
// ---- PART 5 ----

Object.assign(V,{ss2:['foot/tf08/ss2.mp4','Su-24 launches Storm Shadow (archive), 2024 · Ukrainian Air Force'],mb6:['foot/tf08/mb6.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],bk1:['foot/tf08/bk1.mp4','Strike on the Kremniy El plant, Bryansk, 10 Mar 2026 · General Staff of Ukraine'],bk3:['foot/tf08/bk3.mp4','Strike on the Kremniy El plant, Bryansk, 10 Mar 2026 · General Staff of Ukraine'],bv1:['foot/tf08/bv1.mp4','Smoke over Bryansk, 10 Mar 2026 · Exilenova+ (monitoring)'],bv3:['foot/tf08/bv3.mp4','Smoke over Bryansk, 10 Mar 2026 · Exilenova+ (monitoring)'],bk5:['foot/tf08/bk5.mp4','Strike on the Kremniy El plant, Bryansk, 10 Mar 2026 · General Staff of Ukraine'],ss3:['foot/tf08/ss3.mp4','Su-24 launches Storm Shadow (archive), 2024 · Ukrainian Air Force'],kc5:['foot/tf08/kc5.mp4','Kremlin at night (archive, illustrative), Jan 2025 · Kremlin.ru (CC BY 4.0)'],kc6:['foot/tf08/kc6.mp4','Kremlin at night (archive, illustrative), Jan 2025 · Kremlin.ru (CC BY 4.0)'],kc3:['foot/tf08/kc3.mp4','Kremlin at night (archive, illustrative), Jan 2025 · Kremlin.ru (CC BY 4.0)'],kc1:['foot/tf08/kc1.mp4','Kremlin at night (archive, illustrative), Jan 2025 · Kremlin.ru (CC BY 4.0)'],kc4:['foot/tf08/kc4.mp4','Kremlin at night (archive, illustrative), Jan 2025 · Kremlin.ru (CC BY 4.0)'],dn3:['foot/tf08/dn3.mp4','Burnham welcomes Zelensky, Downing Street, 7 Dec 2026 · DRM News (pool)'],dn4:['foot/tf08/dn4.mp4','Burnham welcomes Zelensky, Downing Street, 7 Dec 2026 · DRM News (pool)'],dn8:['foot/tf08/dn8.mp4','Burnham welcomes Zelensky, Downing Street, 7 Dec 2026 · DRM News (pool)'],dh5:['foot/tf08/dh5.mp4','Burnham and Zelensky, 10 Downing Street, 7 Dec 2026 · Zelenskyy official (Instagram)'],dh10:['foot/tf08/dh10.mp4','Burnham and Zelensky, 10 Downing Street, 7 Dec 2026 · Zelenskyy official (Instagram)'],dh6:['foot/tf08/dh6.mp4','Burnham and Zelensky, 10 Downing Street, 7 Dec 2026 · Zelenskyy official (Instagram)'],dh9:['foot/tf08/dh9.mp4','Burnham and Zelensky, 10 Downing Street, 7 Dec 2026 · Zelenskyy official (Instagram)'],ca1:['foot/tf08/ca1.mp4','Andy Burnham meets Volodymyr Zelensky, 10 Downing Street, 7 Dec 2026 · Zelenskyy official (Instagram)'],mb8:['foot/tf08/mb8.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],dn7:['foot/tf08/dn7.mp4','Burnham welcomes Zelensky, Downing Street, 7 Dec 2026 · DRM News (pool)'],dh8:['foot/tf08/dh8.mp4','Burnham and Zelensky, 10 Downing Street, 7 Dec 2026 · Zelenskyy official (Instagram)'],rf1:['foot/tf08/rf1.mp4','Rafale with SCALP missiles, Operation Chammal (archive), Dec 2015 · French Armed Forces'],kc2:['foot/tf08/kc2.mp4','Kremlin at night (archive, illustrative), Jan 2025 · Kremlin.ru (CC BY 4.0)'],dn9:['foot/tf08/dn9.mp4','Burnham welcomes Zelensky, Downing Street, 7 Dec 2026 · DRM News (pool)'],dn6:['foot/tf08/dn6.mp4','Burnham welcomes Zelensky, Downing Street, 7 Dec 2026 · DRM News (pool)'],mb9:['foot/tf08/mb9.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],ss5:['foot/tf08/ss5.mp4','Su-24 launches Storm Shadow (archive), 2024 · Ukrainian Air Force'],ss4:['foot/tf08/ss4.mp4','Su-24 launches Storm Shadow (archive), 2024 · Ukrainian Air Force'],rt4:['foot/tf08/rt4.mp4','Ukrainian pilots train with the RAF (archive), May 2026 · Royal Air Force'],rt1:['foot/tf08/rt1.mp4','Ukrainian pilots train with the RAF (archive), May 2026 · Royal Air Force'],rt5:['foot/tf08/rt5.mp4','Ukrainian pilots train with the RAF (archive), May 2026 · Royal Air Force'],mb14:['foot/tf08/mb14.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],zk1:['foot/tf08/zk1.mp4','Maria Zakharova briefing, Moscow, 27 Aug 2026 · Russian Foreign Ministry'],ss7:['foot/tf08/ss7.mp4','Su-24 launches Storm Shadow (archive), 2024 · Ukrainian Air Force'],iq9:['foot/tf08/iq9.mp4','Iskander-M launcher (archive), Aug 2023 · Russian Ministry of Defence'],bk2:['foot/tf08/bk2.mp4','Strike on the Kremniy El plant, Bryansk, 10 Mar 2026 · General Staff of Ukraine'],bw1:['foot/tf08/bw1.mp4','Smoke over Bryansk, 10 Mar 2026 · Exilenova+ (monitoring)'],bw2:['foot/tf08/bw2.mp4','Smoke over Bryansk, 10 Mar 2026 · Exilenova+ (monitoring)'],bv2:['foot/tf08/bv2.mp4','Smoke over Bryansk, 10 Mar 2026 · Exilenova+ (monitoring)'],su3:['foot/tf08/su3.mp4','Zelensky with Su-24M carrying Storm Shadow and SCALP-EG (archive), Sep 2023 · Ukrinform'],bk4:['foot/tf08/bk4.mp4','Strike on the Kremniy El plant, Bryansk, 10 Mar 2026 · General Staff of Ukraine'],rf2:['foot/tf08/rf2.mp4','Rafale with SCALP missiles, Operation Chammal (archive), Dec 2015 · French Armed Forces'],ms5:['foot/tf08/ms5.mp4','SCALP loading and Mirage 2000 launch (archive), 2019 · French Army'],ms4:['foot/tf08/ms4.mp4','SCALP loading and Mirage 2000 launch (archive), 2019 · French Army'],su1:['foot/tf08/su1.mp4','Zelensky with Su-24M carrying Storm Shadow and SCALP-EG (archive), Sep 2023 · Ukrinform'],su8:['foot/tf08/su8.mp4','Zelensky with Su-24M carrying Storm Shadow and SCALP-EG (archive), Sep 2023 · Ukrinform'],su5:['foot/tf08/su5.mp4','Zelensky with Su-24M carrying Storm Shadow and SCALP-EG (archive), Sep 2023 · Ukrinform'],mf1:['foot/tf08/mf1.mp4','MBDA sites in the UK (archive), 2022 · MBDA'],mf8:['foot/tf08/mf8.mp4','MBDA sites in the UK (archive), 2022 · MBDA'],mc2:['foot/tf08/mc2.mp4','MBDA factory floor (illustrative), 2026 · MBDA'],mc3:['foot/tf08/mc3.mp4','MBDA factory floor (illustrative), 2026 · MBDA'],kv1:['foot/tf08/kv1.mp4','Burnham in Kyiv on Independence Day, 24 Aug 2026 · Zelenskyy official (Instagram)'],kv3:['foot/tf08/kv3.mp4','Burnham in Kyiv on Independence Day, 24 Aug 2026 · Zelenskyy official (Instagram)'],kv5:['foot/tf08/kv5.mp4','Burnham in Kyiv on Independence Day, 24 Aug 2026 · Zelenskyy official (Instagram)'],kv7:['foot/tf08/kv7.mp4','Burnham in Kyiv on Independence Day, 24 Aug 2026 · Zelenskyy official (Instagram)'],kv10:['foot/tf08/kv10.mp4','Burnham in Kyiv on Independence Day, 24 Aug 2026 · Zelenskyy official (Instagram)'],kv8:['foot/tf08/kv8.mp4','Burnham in Kyiv on Independence Day, 24 Aug 2026 · Zelenskyy official (Instagram)'],kv2:['foot/tf08/kv2.mp4','Burnham in Kyiv on Independence Day, 24 Aug 2026 · Zelenskyy official (Instagram)'],kv12:['foot/tf08/kv12.mp4','Burnham in Kyiv on Independence Day, 24 Aug 2026 · Zelenskyy official (Instagram)'],kv4:['foot/tf08/kv4.mp4','Burnham in Kyiv on Independence Day, 24 Aug 2026 · Zelenskyy official (Instagram)'],kv6:['foot/tf08/kv6.mp4','Burnham in Kyiv on Independence Day, 24 Aug 2026 · Zelenskyy official (Instagram)'],mb10:['foot/tf08/mb10.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],ml6:['foot/tf08/ml6.mp4','SCALP loading on a Rafale (archive), 2020 · French Army'],ml11:['foot/tf08/ml11.mp4','SCALP loading on a Rafale (archive), 2020 · French Army'],ml4:['foot/tf08/ml4.mp4','SCALP loading on a Rafale (archive), 2020 · French Army'],ml9:['foot/tf08/ml9.mp4','SCALP loading on a Rafale (archive), 2020 · French Army'],wl4:['foot/tf08/wl4.mp4','Ben Wallace announces Storm Shadow for Ukraine, House of Commons (archive), 11 May 2023 · The Guardian'],mb11:['foot/tf08/mb11.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],zk2:['foot/tf08/zk2.mp4','Maria Zakharova briefing, Moscow, 27 Aug 2026 · Russian Foreign Ministry'],mb3:['foot/tf08/mb3.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],ms1:['foot/tf08/ms1.mp4','SCALP loading and Mirage 2000 launch (archive), 2019 · French Army'],ms8:['foot/tf08/ms8.mp4','SCALP loading and Mirage 2000 launch (archive), 2019 · French Army'],rf5:['foot/tf08/rf5.mp4','Rafale with SCALP missiles, Operation Chammal (archive), Dec 2015 · French Armed Forces'],zs1:['foot/tf08/zs1.mp4','Zircon launch, Barents Sea (archive), May 2026 · Russian Ministry of Defence'],mb5:['foot/tf08/mb5.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],bk6:['foot/tf08/bk6.mp4','Strike on the Kremniy El plant, Bryansk, 10 Mar 2026 · General Staff of Ukraine'],wl3:['foot/tf08/wl3.mp4','Ben Wallace announces Storm Shadow for Ukraine, House of Commons (archive), 11 May 2023 · The Guardian'],zr2:['foot/tf08/zr2.mp4','Zircon launch, frigate Admiral Golovko (archive), Sep 2025 · Russian Ministry of Defence'],zr1:['foot/tf08/zr1.mp4','Zircon launch, frigate Admiral Golovko (archive), Sep 2025 · Russian Ministry of Defence'],gp1:['foot/tf08/gp1.mp4','G20 leaders watch Putin\'s video address, Doral, 14 Dec 2026 · AFP'],mb12:['foot/tf08/mb12.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],zs2:['foot/tf08/zs2.mp4','Zircon launch, Barents Sea (archive), May 2026 · Russian Ministry of Defence'],zs4:['foot/tf08/zs4.mp4','Zircon launch, Barents Sea (archive), May 2026 · Russian Ministry of Defence'],zs3:['foot/tf08/zs3.mp4','Zircon launch, Barents Sea (archive), May 2026 · Russian Ministry of Defence'],mb13:['foot/tf08/mb13.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],rf4:['foot/tf08/rf4.mp4','Rafale with SCALP missiles, Operation Chammal (archive), Dec 2015 · French Armed Forces'],dn5:['foot/tf08/dn5.mp4','Burnham welcomes Zelensky, Downing Street, 7 Dec 2026 · DRM News (pool)'],md1:['foot/tf08/md1.mp4','Putin meets Medvedev (illustrative), 6 Dec 2026 · United Russia'],md2:['foot/tf08/md2.mp4','Putin meets Medvedev (illustrative), 6 Dec 2026 · United Russia'],rf11:['foot/tf08/rf11.mp4','Rafale with SCALP missiles, Operation Chammal (archive), Dec 2015 · French Armed Forces'],ms6:['foot/tf08/ms6.mp4','SCALP loading and Mirage 2000 launch (archive), 2019 · French Army'],wl2:['foot/tf08/wl2.mp4','Ben Wallace announces Storm Shadow for Ukraine, House of Commons (archive), 11 May 2023 · The Guardian'],ik1:['foot/tf08/ik1.mp4','Iskander launch (archive), May 2024 · Russian Ministry of Defence'],mf7:['foot/tf08/mf7.mp4','MBDA sites in the UK (archive), 2022 · MBDA'],an1:['foot/tf08/an1.mp4','Zelensky and Wes Streeting meet Ukrainian pilots, RAF Brize Norton, 6 Dec 2026 · ANI'],an4:['foot/tf08/an4.mp4','Zelensky and Wes Streeting meet Ukrainian pilots, RAF Brize Norton, 6 Dec 2026 · ANI'],an11:['foot/tf08/an11.mp4','Zelensky and Wes Streeting meet Ukrainian pilots, RAF Brize Norton, 6 Dec 2026 · ANI'],cb1:['foot/tf08/cb1.mp4','Zelensky in a Grob Tutor trainer, RAF Brize Norton, 6 Dec 2026 · Zelenskyy official (Instagram)'],dn1:['foot/tf08/dn1.mp4','Burnham welcomes Zelensky, Downing Street, 7 Dec 2026 · DRM News (pool)'],dh4:['foot/tf08/dh4.mp4','Burnham and Zelensky, 10 Downing Street, 7 Dec 2026 · Zelenskyy official (Instagram)'],cp1:['foot/tf08/cp1.mp4','Burnham at the Crimea Platform summit, London, 7 Dec 2026 · DRM News (pool)'],cp3:['foot/tf08/cp3.mp4','Burnham at the Crimea Platform summit, London, 7 Dec 2026 · DRM News (pool)'],cp5:['foot/tf08/cp5.mp4','Burnham at the Crimea Platform summit, London, 7 Dec 2026 · DRM News (pool)'],cp2:['foot/tf08/cp2.mp4','Burnham at the Crimea Platform summit, London, 7 Dec 2026 · DRM News (pool)'],gp3:['foot/tf08/gp3.mp4','G20 leaders watch Putin\'s video address, Doral, 14 Dec 2026 · AFP'],cc1:['foot/tf08/cc1.mp4','Andy Burnham at the G20 plenary, Doral, Miami, 14 Dec 2026 · The White House'],gp4:['foot/tf08/gp4.mp4','G20 leaders watch Putin\'s video address, Doral, 14 Dec 2026 · AFP'],gp5:['foot/tf08/gp5.mp4','G20 leaders watch Putin\'s video address, Doral, 14 Dec 2026 · AFP'],cd1:['foot/tf08/cd1.mp4','Vladimir Putin, G20 video address (English interpretation), 14 Dec 2026 · Kremlin'],gp7:['foot/tf08/gp7.mp4','G20 leaders watch Putin\'s video address, Doral, 14 Dec 2026 · AFP'],kw4:['foot/tf08/kw4.mp4','Kyiv under snow, 7 Dec 2026 · Ukrinform'],kw2:['foot/tf08/kw2.mp4','Kyiv under snow, 7 Dec 2026 · Ukrinform'],mb4:['foot/tf08/mb4.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],ml3:['foot/tf08/ml3.mp4','SCALP loading on a Rafale (archive), 2020 · French Army'],gp6:['foot/tf08/gp6.mp4','G20 leaders watch Putin\'s video address, Doral, 14 Dec 2026 · AFP'],rf8:['foot/tf08/rf8.mp4','Rafale with SCALP missiles, Operation Chammal (archive), Dec 2015 · French Armed Forces'],dh2:['foot/tf08/dh2.mp4','Burnham and Zelensky, 10 Downing Street, 7 Dec 2026 · Zelenskyy official (Instagram)'],gw1:['foot/tf08/gw1.mp4','G20 plenary, Doral, Miami, 14 Dec 2026 · The White House'],gw2:['foot/tf08/gw2.mp4','G20 plenary, Doral, Miami, 14 Dec 2026 · The White House'],lf4:['foot/tf08/lf4.mp4','London financial district (illustrative) · Mixkit'],rz1:['foot/tf08/rz1.mp4','Knighton at RUSI (archive), Dec 2025 · RUSI'],lf1:['foot/tf08/lf1.mp4','London financial district (illustrative) · Mixkit'],rz2:['foot/tf08/rz2.mp4','Knighton at RUSI (archive), Dec 2025 · RUSI'],rz3:['foot/tf08/rz3.mp4','Knighton at RUSI (archive), Dec 2025 · RUSI'],ce1:['foot/tf08/ce1.mp4','Air Chief Marshal Sir Richard Knighton, RUSI Annual CDS Lecture, London, 14 Dec 2026 · RUSI'],rz4:['foot/tf08/rz4.mp4','Knighton at RUSI (archive), Dec 2025 · RUSI'],rz5:['foot/tf08/rz5.mp4','Knighton at RUSI (archive), Dec 2025 · RUSI'],iq7:['foot/tf08/iq7.mp4','Iskander-M launcher (archive), Aug 2023 · Russian Ministry of Defence'],lf3:['foot/tf08/lf3.mp4','London financial district (illustrative) · Mixkit'],iq2:['foot/tf08/iq2.mp4','Iskander-M launcher (archive), Aug 2023 · Russian Ministry of Defence'],lc4:['foot/tf08/lc4.mp4','City of London (illustrative), 2025 · Acabashi via Wikimedia (CC BY-SA 4.0)'],lf2:['foot/tf08/lf2.mp4','London financial district (illustrative) · Mixkit'],rh1:['foot/tf08/rh1.mp4','Defence factory in Telford, UK (illustrative), Nov 2026 · Rheinmetall'],zs5:['foot/tf08/zs5.mp4','Zircon launch, Barents Sea (archive), May 2026 · Russian Ministry of Defence'],zr3:['foot/tf08/zr3.mp4','Zircon launch, frigate Admiral Golovko (archive), Sep 2025 · Russian Ministry of Defence'],iq5:['foot/tf08/iq5.mp4','Iskander-M launcher (archive), Aug 2023 · Russian Ministry of Defence'],zr5:['foot/tf08/zr5.mp4','Zircon launch, frigate Admiral Golovko (archive), Sep 2025 · Russian Ministry of Defence'],lc2:['foot/tf08/lc2.mp4','City of London (illustrative), 2025 · Acabashi via Wikimedia (CC BY-SA 4.0)'],lc5:['foot/tf08/lc5.mp4','City of London (illustrative), 2025 · Acabashi via Wikimedia (CC BY-SA 4.0)'],zr4:['foot/tf08/zr4.mp4','Zircon launch, frigate Admiral Golovko (archive), Sep 2025 · Russian Ministry of Defence'],lc6:['foot/tf08/lc6.mp4','City of London (illustrative), 2025 · Acabashi via Wikimedia (CC BY-SA 4.0)'],iq6:['foot/tf08/iq6.mp4','Iskander-M launcher (archive), Aug 2023 · Russian Ministry of Defence'],zs6:['foot/tf08/zs6.mp4','Zircon launch, Barents Sea (archive), May 2026 · Russian Ministry of Defence'],rh4:['foot/tf08/rh4.mp4','Defence factory in Telford, UK (illustrative), Nov 2026 · Rheinmetall'],dh7:['foot/tf08/dh7.mp4','Burnham and Zelensky, 10 Downing Street, 7 Dec 2026 · Zelenskyy official (Instagram)'],iq4:['foot/tf08/iq4.mp4','Iskander-M launcher (archive), Aug 2023 · Russian Ministry of Defence'],iq8:['foot/tf08/iq8.mp4','Iskander-M launcher (archive), Aug 2023 · Russian Ministry of Defence'],lc3:['foot/tf08/lc3.mp4','City of London (illustrative), 2025 · Acabashi via Wikimedia (CC BY-SA 4.0)'],su4:['foot/tf08/su4.mp4','Zelensky with Su-24M carrying Storm Shadow and SCALP-EG (archive), Sep 2023 · Ukrinform'],lc1:['foot/tf08/lc1.mp4','City of London (illustrative), 2025 · Acabashi via Wikimedia (CC BY-SA 4.0)'],gp8:['foot/tf08/gp8.mp4','G20 leaders watch Putin\'s video address, Doral, 14 Dec 2026 · AFP'],rh2:['foot/tf08/rh2.mp4','Defence factory in Telford, UK (illustrative), Nov 2026 · Rheinmetall'],iq1:['foot/tf08/iq1.mp4','Iskander-M launcher (archive), Aug 2023 · Russian Ministry of Defence'],iq3:['foot/tf08/iq3.mp4','Iskander-M launcher (archive), Aug 2023 · Russian Ministry of Defence'],gp2:['foot/tf08/gp2.mp4','G20 leaders watch Putin\'s video address, Doral, 14 Dec 2026 · AFP'],zr6:['foot/tf08/zr6.mp4','Zircon launch, frigate Admiral Golovko (archive), Sep 2025 · Russian Ministry of Defence'],dh3:['foot/tf08/dh3.mp4','Burnham and Zelensky, 10 Downing Street, 7 Dec 2026 · Zelenskyy official (Instagram)'],dh1:['foot/tf08/dh1.mp4','Burnham and Zelensky, 10 Downing Street, 7 Dec 2026 · Zelenskyy official (Instagram)'],mb2:['foot/tf08/mb2.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],mb15:['foot/tf08/mb15.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],mb7:['foot/tf08/mb7.mp4','Storm Shadow / SCALP trials and launches (archive), 2015 · MBDA'],gc11:['foot/tf08/gc11.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],gc1:['foot/tf08/gc1.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],ml5:['foot/tf08/ml5.mp4','SCALP loading on a Rafale (archive), 2020 · French Army'],ml10:['foot/tf08/ml10.mp4','SCALP loading on a Rafale (archive), 2020 · French Army'],pz2:['foot/tf08/pz2.mp4','Pantsir-S air defence (archive), Jan 2026 · Russian Ministry of Defence'],py3:['foot/tf08/py3.mp4','Pantsir-S air defence (archive), Dec 2025 · Russian Ministry of Defence'],gb1:['foot/tf08/gb1.mp4','Su-34 with guided bombs (archive, illustrative), Sep 2024 · Russian Ministry of Defence'],ms7:['foot/tf08/ms7.mp4','SCALP loading and Mirage 2000 launch (archive), 2019 · French Army'],ms3:['foot/tf08/ms3.mp4','SCALP loading and Mirage 2000 launch (archive), 2019 · French Army'],rf9:['foot/tf08/rf9.mp4','Rafale with SCALP missiles, Operation Chammal (archive), Dec 2015 · French Armed Forces'],ms2:['foot/tf08/ms2.mp4','SCALP loading and Mirage 2000 launch (archive), 2019 · French Army'],ms10:['foot/tf08/ms10.mp4','SCALP loading and Mirage 2000 launch (archive), 2019 · French Army'],ms9:['foot/tf08/ms9.mp4','SCALP loading and Mirage 2000 launch (archive), 2019 · French Army'],ye1:['foot/tf08/ye1.mp4','Smoke over Yelets, 25 Oct 2026 · Exilenova+ (monitoring)'],gc12:['foot/tf08/gc12.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],gc7:['foot/tf08/gc7.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],ml8:['foot/tf08/ml8.mp4','SCALP loading on a Rafale (archive), 2020 · French Army'],ml2:['foot/tf08/ml2.mp4','SCALP loading on a Rafale (archive), 2020 · French Army'],ml1:['foot/tf08/ml1.mp4','SCALP loading on a Rafale (archive), 2020 · French Army'],gc10:['foot/tf08/gc10.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],gb4:['foot/tf08/gb4.mp4','Su-34 with guided bombs (archive, illustrative), Sep 2024 · Russian Ministry of Defence'],py1:['foot/tf08/py1.mp4','Pantsir-S air defence (archive), Dec 2025 · Russian Ministry of Defence'],gc13:['foot/tf08/gc13.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],ml7:['foot/tf08/ml7.mp4','SCALP loading on a Rafale (archive), 2020 · French Army'],or3:['foot/tf08/or3.mp4','Fireball over Oryol, 23 Oct 2026 · Exilenova+ (monitoring)'],gb3:['foot/tf08/gb3.mp4','Su-34 with guided bombs (archive, illustrative), Sep 2024 · Russian Ministry of Defence'],oa2:['foot/tf08/oa2.mp4','Aftermath in Oryol, 23 Oct 2026 · Exilenova+ (monitoring)'],ye2:['foot/tf08/ye2.mp4','Smoke over Yelets, 25 Oct 2026 · Exilenova+ (monitoring)'],oa3:['foot/tf08/oa3.mp4','Aftermath in Oryol, 23 Oct 2026 · Exilenova+ (monitoring)'],su2:['foot/tf08/su2.mp4','Zelensky with Su-24M carrying Storm Shadow and SCALP-EG (archive), Sep 2023 · Ukrinform'],sp1:['foot/tf08/sp1.mp4','Su-24 pair launch (archive), Aug 2024 · Ukrainian Air Force via Militarnyi'],su6:['foot/tf08/su6.mp4','Zelensky with Su-24M carrying Storm Shadow and SCALP-EG (archive), Sep 2023 · Ukrinform'],su9:['foot/tf08/su9.mp4','Zelensky with Su-24M carrying Storm Shadow and SCALP-EG (archive), Sep 2023 · Ukrinform'],su7:['foot/tf08/su7.mp4','Zelensky with Su-24M carrying Storm Shadow and SCALP-EG (archive), Sep 2023 · Ukrinform'],gc6:['foot/tf08/gc6.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],or2:['foot/tf08/or2.mp4','Fireball over Oryol, 23 Oct 2026 · Exilenova+ (monitoring)'],sp2:['foot/tf08/sp2.mp4','Su-24 pair launch (archive), Aug 2024 · Ukrainian Air Force via Militarnyi'],py2:['foot/tf08/py2.mp4','Pantsir-S air defence (archive), Dec 2025 · Russian Ministry of Defence'],gb7:['foot/tf08/gb7.mp4','Su-34 with guided bombs (archive, illustrative), Sep 2024 · Russian Ministry of Defence'],or1:['foot/tf08/or1.mp4','Fireball over Oryol, 23 Oct 2026 · Exilenova+ (monitoring)'],oa1:['foot/tf08/oa1.mp4','Aftermath in Oryol, 23 Oct 2026 · Exilenova+ (monitoring)'],oa4:['foot/tf08/oa4.mp4','Aftermath in Oryol, 23 Oct 2026 · Exilenova+ (monitoring)'],rf6:['foot/tf08/rf6.mp4','Rafale with SCALP missiles, Operation Chammal (archive), Dec 2015 · French Armed Forces'],ye3:['foot/tf08/ye3.mp4','Smoke over Yelets, 25 Oct 2026 · Exilenova+ (monitoring)'],ye4:['foot/tf08/ye4.mp4','Smoke over Yelets, 25 Oct 2026 · Exilenova+ (monitoring)'],pz1:['foot/tf08/pz1.mp4','Pantsir-S air defence (archive), Jan 2026 · Russian Ministry of Defence'],gc5:['foot/tf08/gc5.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],gb2:['foot/tf08/gb2.mp4','Su-34 with guided bombs (archive, illustrative), Sep 2024 · Russian Ministry of Defence'],gb6:['foot/tf08/gb6.mp4','Su-34 with guided bombs (archive, illustrative), Sep 2024 · Russian Ministry of Defence'],rf7:['foot/tf08/rf7.mp4','Rafale with SCALP missiles, Operation Chammal (archive), Dec 2015 · French Armed Forces'],rf3:['foot/tf08/rf3.mp4','Rafale with SCALP missiles, Operation Chammal (archive), Dec 2015 · French Armed Forces'],gc4:['foot/tf08/gc4.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],gb5:['foot/tf08/gb5.mp4','Su-34 with guided bombs (archive, illustrative), Sep 2024 · Russian Ministry of Defence'],gc2:['foot/tf08/gc2.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],rf10:['foot/tf08/rf10.mp4','Rafale with SCALP missiles, Operation Chammal (archive), Dec 2015 · French Armed Forces'],gc3:['foot/tf08/gc3.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],gc9:['foot/tf08/gc9.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],gc8:['foot/tf08/gc8.mp4','Su-34 with FAB-500 glide bombs (archive, illustrative), Mar 2024 · Russian Ministry of Defence'],pz3:['foot/tf08/pz3.mp4','Pantsir-S air defence (archive), Jan 2026 · Russian Ministry of Defence'],an3:['foot/tf08/an3.mp4','Zelensky and Wes Streeting meet Ukrainian pilots, RAF Brize Norton, 6 Dec 2026 · ANI'],fx5:['foot/tf08/fx5.mp4','Ukrainian F-16 at a dispersed airfield (archive), 2025 · Ukrainian Air Force'],rt2:['foot/tf08/rt2.mp4','Ukrainian pilots train with the RAF (archive), May 2026 · Royal Air Force'],an7:['foot/tf08/an7.mp4','Zelensky and Wes Streeting meet Ukrainian pilots, RAF Brize Norton, 6 Dec 2026 · ANI'],an5:['foot/tf08/an5.mp4','Zelensky and Wes Streeting meet Ukrainian pilots, RAF Brize Norton, 6 Dec 2026 · ANI'],an6:['foot/tf08/an6.mp4','Zelensky and Wes Streeting meet Ukrainian pilots, RAF Brize Norton, 6 Dec 2026 · ANI'],fx6:['foot/tf08/fx6.mp4','Ukrainian F-16 at a dispersed airfield (archive), 2025 · Ukrainian Air Force'],if3:['foot/tf08/if3.mp4','Operation Interflex training in the UK (archive), 2024 · UK Ministry of Defence'],ig2:['foot/tf08/ig2.mp4','Interflex training (archive), 2025 · General Staff of Ukraine'],ig3:['foot/tf08/ig3.mp4','Interflex training (archive), 2025 · General Staff of Ukraine'],ig4:['foot/tf08/ig4.mp4','Interflex training (archive), 2025 · General Staff of Ukraine'],rt3:['foot/tf08/rt3.mp4','Ukrainian pilots train with the RAF (archive), May 2026 · Royal Air Force'],if5:['foot/tf08/if5.mp4','Operation Interflex training in the UK (archive), 2024 · UK Ministry of Defence'],an8:['foot/tf08/an8.mp4','Zelensky and Wes Streeting meet Ukrainian pilots, RAF Brize Norton, 6 Dec 2026 · ANI'],mf4:['foot/tf08/mf4.mp4','MBDA sites in the UK (archive), 2022 · MBDA'],an2:['foot/tf08/an2.mp4','Zelensky and Wes Streeting meet Ukrainian pilots, RAF Brize Norton, 6 Dec 2026 · ANI'],kv9:['foot/tf08/kv9.mp4','Burnham in Kyiv on Independence Day, 24 Aug 2026 · Zelenskyy official (Instagram)'],kv11:['foot/tf08/kv11.mp4','Burnham in Kyiv on Independence Day, 24 Aug 2026 · Zelenskyy official (Instagram)'],mf5:['foot/tf08/mf5.mp4','MBDA sites in the UK (archive), 2022 · MBDA'],an9:['foot/tf08/an9.mp4','Zelensky and Wes Streeting meet Ukrainian pilots, RAF Brize Norton, 6 Dec 2026 · ANI'],an10:['foot/tf08/an10.mp4','Zelensky and Wes Streeting meet Ukrainian pilots, RAF Brize Norton, 6 Dec 2026 · ANI'],fx3:['foot/tf08/fx3.mp4','Ukrainian F-16 at a dispersed airfield (archive), 2025 · Ukrainian Air Force'],ig5:['foot/tf08/ig5.mp4','Interflex training (archive), 2025 · General Staff of Ukraine'],ig1:['foot/tf08/ig1.mp4','Interflex training (archive), 2025 · General Staff of Ukraine'],kw1:['foot/tf08/kw1.mp4','Kyiv under snow, 7 Dec 2026 · Ukrinform'],kw7:['foot/tf08/kw7.mp4','Kyiv under snow, 7 Dec 2026 · Ukrinform'],kt2:['foot/tf08/kt2.mp4','Kyiv\'s main Christmas tree, Sofiyska Square, 6 Dec 2026 · Ukrinform'],kw8:['foot/tf08/kw8.mp4','Kyiv under snow, 7 Dec 2026 · Ukrinform'],kw9:['foot/tf08/kw9.mp4','Kyiv under snow, 7 Dec 2026 · Ukrinform'],kt1:['foot/tf08/kt1.mp4','Kyiv\'s main Christmas tree, Sofiyska Square, 6 Dec 2026 · Ukrinform'],kt6:['foot/tf08/kt6.mp4','Kyiv\'s main Christmas tree, Sofiyska Square, 6 Dec 2026 · Ukrinform'],dn10:['foot/tf08/dn10.mp4','Burnham welcomes Zelensky, Downing Street, 7 Dec 2026 · DRM News (pool)'],wl1:['foot/tf08/wl1.mp4','Ben Wallace announces Storm Shadow for Ukraine, House of Commons (archive), 11 May 2023 · The Guardian'],kt3:['foot/tf08/kt3.mp4','Kyiv\'s main Christmas tree, Sofiyska Square, 6 Dec 2026 · Ukrinform'],kw6:['foot/tf08/kw6.mp4','Kyiv under snow, 7 Dec 2026 · Ukrinform'],kt4:['foot/tf08/kt4.mp4','Kyiv\'s main Christmas tree, Sofiyska Square, 6 Dec 2026 · Ukrinform'],dn2:['foot/tf08/dn2.mp4','Burnham welcomes Zelensky, Downing Street, 7 Dec 2026 · DRM News (pool)'],kt5:['foot/tf08/kt5.mp4','Kyiv\'s main Christmas tree, Sofiyska Square, 6 Dec 2026 · Ukrinform'],kw5:['foot/tf08/kw5.mp4','Kyiv under snow, 7 Dec 2026 · Ukrinform'],mf9:['foot/tf08/mf9.mp4','MBDA sites in the UK (archive), 2022 · MBDA'],mf2:['foot/tf08/mf2.mp4','MBDA sites in the UK (archive), 2022 · MBDA'],mf6:['foot/tf08/mf6.mp4','MBDA sites in the UK (archive), 2022 · MBDA'],mf3:['foot/tf08/mf3.mp4','MBDA sites in the UK (archive), 2022 · MBDA']});
B('Russia threatened Britain,','ss2',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('so Britain answered with Storm Shadows.','mb6',0.1,(t,l,s)=>{dim(.08);});
B('On the tenth of March, just after nightfall,','bk1',0.1,(t,l,s)=>{dim(.08);});
S('explosions lit up the Russian city of Bryansk,',[34.0,52.8,6.6,7.0],(t,l,s)=>{ru(t,s.t0);ua(t,s.t0+.2);pin9(P9.bry,'BRYANSK',t,s.t0+.7,RUC,{dy:-54});ruler(P9.bryb,P9.bry,'≈100 KM',t,s.t0+1.3,YL);const p=pr(P9.bry);boom(p[0],p[1],t,s.t0+1.0);bottomTag('10 MARCH 2026 · BRYANSK, RUSSIA',t,s.t0+1.8);},{sx:[[0,'whoosh_long',-20]]});
B('The target was a factory called Kremniy El','bk3',0.1,(t,l,s)=>{dim(.08);});
B('one of the biggest makers of microchips for Russia\'s missiles.','bv1',0.1,(t,l,s)=>{dim(.08);});
B('for russia\'s missiles','bv3',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s General Staff said what hit it:','bk5',0.1,(t,l,s)=>{dim(.08);});
B('British-supplied Storm Shadow cruise missiles.','ss3',0.1,(t,l,s)=>{dim(.08);});
S('The next day, Russia\'s Foreign Ministry blamed Britain directly.',[16,53.5,3.6,3.9],(t,l,s)=>{ru(t,s.t0);gb(t,s.t0+.3,{flag:'flag_gb'});pin9(P9.mos,'MOSCOW',t,s.t0+.6,RUC,{dy:-50});pin9(P9.lon,'LONDON',t,s.t0+.9,'#ffffff',{dy:-50});neon([P9.mos,[20,56.5],P9.lon],t,s.t0+1.1,1.3,RUC,{w:5,dash:[14,9]});bottomTag('MFA, 11 MAR: "A FUNDAMENTALLY NEW LEVEL OF DESTRUCTION"',t,s.t0+2.2);});
B('And it threatened what it called','kc5',0.1,(t,l,s)=>{dim(.08);});
B('fundamentally new level','kc6',0.1,(t,l,s)=>{dim(.08);});
B('and human casualties','kc3',0.1,(t,l,s)=>{dim(.08);});
B('Most countries would read a threat like that and slow down.','kc1',0.1,(t,l,s)=>{dim(.08);});
B('and slow down','kc4',0.1,(t,l,s)=>{dim(.08);});
B('Britain did the opposite.','dn3',0.1,(t,l,s)=>{dim(.08);});
B('On the seventh of December, Prime Minister Andy Burnham stood in Downing Street','dn4',0.1,(t,l,s)=>{dim(.08);});
B('stood in downing','dn8',0.1,(t,l,s)=>{dim(.08);});
B('and announced a new package of Storm Shadow missiles for Ukraine,','dh5',0.1,(t,l,s)=>{dim(.08);});
B('storm shadow missiles','dh10',0.1,(t,l,s)=>{dim(.08);});
B('with deliveries starting in January.','dh6',0.1,(t,l,s)=>{dim(.08);});
B('january we are','dh9',0.1,(t,l,s)=>{dim(.08);});
B('We are announcing today that we will be making available','ca1',0.1,(t,l,s)=>{dim(.08);});
B('How many missiles?','mb8',0.1,(t,l,s)=>{dim(.08);});
B('London won\'t say.','dn7',0.1,(t,l,s)=>{dim(.08);});
B('And that silence is deliberate.','dh8',0.1,(t,l,s)=>{dim(.08);});
B('So tonight, two questions.','rf1',0.1,(t,l,s)=>{dim(.08);});
B('Question one:','kc2',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('why does Britain keep raising the stakes,','dn9',0.1,(t,l,s)=>{dim(.08);});
B('time moscow threatens','dn6',0.1,(t,l,s)=>{dim(.08);});
B('And question two:','mb9',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('what can a few dozen British missiles actually do','ss5',0.1,(t,l,s)=>{dim(.08);});
B('actually do and','ss4',0.1,(t,l,s)=>{dim(.08);});
B('and why might the most dangerous thing London is giving Ukraine','rt4',0.1,(t,l,s)=>{dim(.08);});
B('london is giving','rt1',0.1,(t,l,s)=>{dim(.08);});
B('be a missile','rt5',0.1,(t,l,s)=>{dim(.08);});
B('To answer the first, you have to see the pattern.','mb14',0.1,(t,l,s)=>{dim(.08);});
B('Because this is not one threat and one answer.','zk1',0.1,(t,l,s)=>{dim(.08);});
B('It is a ladder.','ss7',0.1,(t,l,s)=>{dim(.08);});
B('And both sides have been climbing it all year.','iq9',0.1,(t,l,s)=>{dim(.08);});
B('Step one was Bryansk.','bk2',0.1,(t,l,s)=>{dim(.08);tag('1 · THE LADDER',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('The Kremniy El plant makes electronic components',[34.36,53.24,9.2,9.6],(t,l,s)=>{ru(t,s.t0,{fa:.25});pin9(P9.bry,'KREMNIY EL · BRYANSK',t,s.t0+.4,RUC,{dy:-60});icon3('flagw_factory',P9.bry,90,t,s.t0+.8,{});bottomTag('MICROCHIPS FOR MISSILE GUIDANCE · INCLUDING ISKANDER',t,s.t0+1.6);});
B('Ukraine had hit it before, in October 2024.','bw1',0.1,(t,l,s)=>{dim(.08);});
B('october 2024 this','bw2',0.1,(t,l,s)=>{dim(.08);});
B('This time, the regional governor said six people were killed and thirty-seven injured.','bv2',0.1,(t,l,s)=>{dim(.08);});
B('were killed and','su3',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine said the production halls were badly damaged.','bk4',0.1,(t,l,s)=>{dim(.08);});
S('And open-source analysts counted as many as seven Storm Shadow hits on the site.',[34.36,53.24,10.4,10.8],(t,l,s)=>{ru(t,s.t0,{fa:.2});pingsIn([34.30,53.21,34.42,53.27],7,t,s.t0+.4,RUC,30,.25);bigLbl('UP TO 7 HITS',[34.36,53.31],t,s.t0+2.2,{size:84});bottomTag('6 KILLED · 37 INJURED (REGIONAL GOVERNOR)',t,s.t0+2.8);});
S('Moscow summoned the British and French ambassadors.',[16,52,3.7,4.0],(t,l,s)=>{ru(t,s.t0);gb(t,s.t0+.3,{flag:'flag_gb'});liftId(FR_,t,s.t0+.5,UK,{h:6,fa:.5,lw:3,flag:'flag_fr'});pin9(P9.mos,'MOSCOW',t,s.t0+.8,RUC,{dy:-50});neon([P9.mos,[18,56],P9.lon],t,s.t0+1.1,1.2,RUC,{w:4,dash:[12,9]});neon([P9.mos,[18,51],P9.par],t,s.t0+1.3,1.2,RUC,{w:4,dash:[12,9]});bottomTag('STORM SHADOW (UK) = SCALP (FRANCE) · ONE MISSILE, TWO NAMES',t,s.t0+2.4);});
B('the French call it SCALP','rf2',0.1,(t,l,s)=>{dim(.08);});
B('and Russia wanted both capitals to know it was watching.','ms5',0.1,(t,l,s)=>{dim(.08);});
B('to know it','ms4',0.1,(t,l,s)=>{dim(.08);});
B('This was not a new fight.','su1',0.1,(t,l,s)=>{dim(.08);});
S('In May 2023, Britain became the first country',[15,51.5,3.8,4.1],(t,l,s)=>{gb(t,s.t0,{flag:'flag_gb'});ua(t,s.t0+.3,{flag:'flag_ua'});ru(t,s.t0+.3,{fa:.25});neon([P9.lon,[15,53],P9.kyv],t,s.t0+.9,1.4,YL,{w:5,dash:[14,9]});icon3('flagw_cruise',P9.kyv,80,t,s.t0+2.1,{});bottomTag('MAY 2023 · FIRST LONG-RANGE CRUISE MISSILES FOR UKRAINE',t,s.t0+2.2);});
B('and Storm Shadow has been striking Russian targets ever since.','su8',0.1,(t,l,s)=>{dim(.08);});
B('targets ever since','su5',0.1,(t,l,s)=>{dim(.08);});
B('But for years, the missile\'s makers had not even been producing it.','mf1',0.1,(t,l,s)=>{dim(.08);});
B('had not even','mf8',0.1,(t,l,s)=>{dim(.08);});
S('In July 2025, MBDA announced it was restarting Storm Shadow production',[-1.4,52.6,6.3,6.6],(t,l,s)=>{gb(t,s.t0,{flag:'flag_gb'});pin9(P9.ste,'MBDA · STEVENAGE',t,s.t0+.5,YL,{dy:-54});pin9(P9.bol,'MBDA · BOLTON',t,s.t0+.9,YL,{dy:-54});icon3('flagw_factory',P9.ste,70,t,s.t0+1.2,{});icon3('flagw_factory',P9.bol,70,t,s.t0+1.4,{});bottomTag('JULY 2025 · PRODUCTION RESTARTS AFTER ~15 YEARS',t,s.t0+2.0);});
B('The war had turned an old missile into a new industry.','mc2',0.1,(t,l,s)=>{dim(.08);});
B('a new industry','mc3',0.1,(t,l,s)=>{dim(.08);});
B('Step two came in August.','kv1',0.1,(t,l,s)=>{dim(.08);chip('STEP 2',0,330,t,s.t0+0.4,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('On the twenty-fourth of August','kv3',0.1,(t,l,s)=>{dim(.08);});
B('ukraine\'s independence day','kv5',0.1,(t,l,s)=>{dim(.08);});
B('Andy Burnham made his first foreign trip as prime minister.','kv7',0.1,(t,l,s)=>{dim(.08);});
B('trip as prime','kv10',0.1,(t,l,s)=>{dim(.08);});
S('He went to Kyiv.',[15,51.5,3.8,4.1],(t,l,s)=>{gb(t,s.t0,{flag:'flag_gb'});ua(t,s.t0+.2,{flag:'flag_ua'});route([P9.lon,[10,52.5],[20,52],P9.kyv],t,s.t0+.5,1.6,'#ffffff');pin9(P9.kyv,'KYIV',t,s.t0+1.9,YL,{dy:-50});bottomTag('24 AUG 2026 · FIRST FOREIGN TRIP AS PRIME MINISTER',t,s.t0+2.1);});
B('And there, he authorised the missile\'s maker, MBDA,','kv8',0.1,(t,l,s)=>{dim(.08);});
B('mbda to share','kv2',0.1,(t,l,s)=>{dim(.08);});
B('technical data on','kv12',0.1,(t,l,s)=>{dim(.08);});
B('inside the missile','kv4',0.1,(t,l,s)=>{dim(.08);});
B('That sounds like paperwork.','kv6',0.1,(t,l,s)=>{dim(.08);});
B('It isn\'t.','mb10',0.1,(t,l,s)=>{dim(.08);});
S('France had already agreed to let Ukraine build the missile at home.',[16,50,3.8,4.1],(t,l,s)=>{liftId(FR_,t,s.t0,UK,{h:6,fa:.5,lw:3,flag:'flag_fr'});gb(t,s.t0+.3,{flag:'flag_gb'});ua(t,s.t0+.5,{flag:'flag_ua'});neon([P9.par,[16,49],P9.kyv],t,s.t0+.9,1.3,YL,{w:5});neon([P9.lon,[16,52],P9.kyv],t,s.t0+1.6,1.3,UK,{w:5,dash:[14,9]});icon3('flagw_factory',P9.kyv,90,t,s.t0+2.2,{});bottomTag('FRANCE: GREEN LIGHT · BRITAIN: THE MISSING DATA',t,s.t0+2.4);});
B('But without Britain\'s data, especially on the British components,','ml6',0.1,(t,l,s)=>{dim(.08);});
B('components the plan','ml11',0.1,(t,l,s)=>{dim(.08);});
B('Burnham\'s decision cleared the way','ml4',0.1,(t,l,s)=>{dim(.08);});
B('lines on ukrainian','ml9',0.1,(t,l,s)=>{dim(.08);});
B('The Kremlin\'s reaction came fast.','wl4',0.1,(t,l,s)=>{dim(.08);});
S('Spokesman Dmitry Peskov called it',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_pk',t,s,'Dmitry Peskov, Kremlin spokesman, 10 Dec 2026 · Kremlin.ru');if(t>s.t0+.7)tagLbl('PESKOV: “FUEL ON THE FIRE”',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('And he said something that should not be missed:','mb11',0.1,(t,l,s)=>{dim(.08);});
S('that Russia was already gathering information on possible missile production sites in Ukraine,',[31.5,49,5.4,5.7],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua',fa:.45});ru(t,s.t0+.2,{fa:.3});pingsIn([24,46.5,38,51.8],14,t,s.t0+.6,RUC,24,.1);bottomTag('PESKOV, 24 AUG 2026 · LOCATING PRODUCTION SITES TO DESTROY THEM',t,s.t0+2.0);});
B('Days later, the Foreign Ministry went further.','zk2',0.1,(t,l,s)=>{dim(.08);});
B('Spokeswoman Maria Zakharova said British military assets','mb3',0.1,(t,l,s)=>{dim(.08);});
B('military assets in','ms1',0.1,(t,l,s)=>{dim(.08);});
B('beyond could be','ms8',0.1,(t,l,s)=>{dim(.08);});
B('to attacks carried','rf5',0.1,(t,l,s)=>{dim(.08);});
S('Beyond Ukraine.',[12,52,3.6,3.9],(t,l,s)=>{ua(t,s.t0,{fa:.3});gb(t,s.t0,{col:RUC,flag:'flag_gb'});ru(t,s.t0+.2,{fa:.3});ring9(P9.lon,120,t,s.t0+.5,RUC,{dash:[14,10]});bottomTag('ZAKHAROVA, 27 AUG: BRITISH ASSETS "IN UKRAINE AND BEYOND"',t,s.t0+1.0);});
B('Moscow was no longer talking only about the battlefield.','zs1',0.1,(t,l,s)=>{dim(.08);});
B('Zakharova said London was','mb5',0.1,(t,l,s)=>{dim(.08);});
B('away from becoming','bk6',0.1,(t,l,s)=>{dim(.08);});
B('what she called','wl3',0.1,(t,l,s)=>{dim(.08);});
B('and warned of catastrophic consequences','zr2',0.1,(t,l,s)=>{dim(.08);});
B('britain did not','zr1',0.1,(t,l,s)=>{dim(.08);});
B('Step three: December.','gp1',0.1,(t,l,s)=>{dim(.08);chip('STEP 3',0,330,t,s.t0+0.4,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('And this is where it gets interesting.','mb12',0.1,(t,l,s)=>{dim(.08);});
B('In the first days of the month, Moscow turned up the volume again.','zs2',0.1,(t,l,s)=>{dim(.08);});
B('turned up the','zs4',0.1,(t,l,s)=>{dim(.08);});
B('officials and pro','zs3',0.1,(t,l,s)=>{dim(.08);});
S('circulated what they said was a transcript of a phone call',[20,51,3.4,3.7],(t,l,s)=>{gb(t,s.t0,{flag:'flag_gb'});liftId(FR_,t,s.t0+.2,UK,{h:6,fa:.5,lw:3,flag:'flag_fr'});ru(t,s.t0+.2,{fa:.3});neon([P9.lon,[1.5,50.4],P9.par],t,s.t0+.7,.8,'#ffffff',{w:4,dash:[8,8]});icon3('flagw_phone',[0.9,50.2],80,t,s.t0+1.0,{});pin9(P9.kal,'KALININGRAD?',t,s.t0+1.5,RUC,{dy:-50});pin9(P9.cri,'CRIMEA?',t,s.t0+1.8,RUC,{dy:-50});bottomTag('LONDON & PARIS: "AN OBVIOUS FAKE"',t,s.t0+2.4);});
B('a blockade of russia and','mb13',0.1,(t,l,s)=>{dim(.08);});
B('of kaliningrad and','rf4',0.1,(t,l,s)=>{dim(.08);});
B('London and Paris called it an obvious fake.','dn5',0.1,(t,l,s)=>{dim(.08);});
B('But Dmitry Medvedev, the deputy head of Russia\'s Security Council,','md1',0.1,(t,l,s)=>{dim(.08);});
B('security council used','md2',0.1,(t,l,s)=>{dim(.08);});
B('told the state','rf11',0.1,(t,l,s)=>{dim(.08);});
S('that if Russia struck Britain, France and Germany first with nuclear weapons,',[14,52,3.6,3.9],(t,l,s)=>{ru(t,s.t0,{fa:.4});[[GB_,P9.lon],[FR_,P9.par],[DE_,P9.ber]].forEach(([c,p],i)=>{liftId(c,t,s.t0+.4+i*.3,RUC,{h:6,fa:.45,lw:2});icon3('flagw_nuke',p,70,t,s.t0+1.2+i*.3,{});});bottomTag('MEDVEDEV TO RIA NOVOSTI · DEC 2026 · "NO COUNTERSTRIKE"',t,s.t0+2.3);});
B('because, he claimed, the Americans would stay out of it.','ms6',0.1,(t,l,s)=>{dim(.08);});
B('would stay out','wl2',0.1,(t,l,s)=>{dim(.08);});
B('A nuclear threat, built on a document both governments call fake.','ik1',0.1,(t,l,s)=>{dim(.08);});
B('both governments call','mf7',0.1,(t,l,s)=>{dim(.08);});
B('That was the atmosphere in which Zelensky got on a plane to Britain.','an1',0.1,(t,l,s)=>{dim(.08);});
B('got on a','an4',0.1,(t,l,s)=>{dim(.08);});
S('On the sixth of December, Ukraine\'s Armed Forces Day,',[15,51.5,3.8,4.1],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua'});gb(t,s.t0+.2,{flag:'flag_gb'});route([P9.kyv,[20,52.5],[8,52.5],P9.bzn],t,s.t0+.5,1.8,'#ffffff');pin9(P9.bzn,'BRIZE NORTON',t,s.t0+2.1,YL,{dy:-50});bottomTag('6 DEC 2026 · ZELENSKY LANDS IN BRITAIN',t,s.t0+2.2);});
B('His first stop was not Downing Street.','an11',0.1,(t,l,s)=>{dim(.08);});
S('It was RAF Brize Norton, an air base in Oxfordshire,',[-1.0,51.65,7.8,8.2],(t,l,s)=>{gb(t,s.t0,{fa:.3});pin9(P9.bzn,'RAF BRIZE NORTON',t,s.t0+.4,YL,{dy:-56});icon3('flagw_airbase',P9.bzn,80,t,s.t0+.8,{});pin9(P9.lon,'LONDON',t,s.t0+1.0,'#ffffff',{dy:-50});ruler(P9.bzn,P9.lon,'≈100 KM',t,s.t0+1.4,YL);bottomTag('6 DEC 2026 · UKRAINE\'S ARMED FORCES DAY',t,s.t0+2.0);});
S('where Britain\'s Defence Secretary, Wes Streeting, was waiting',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_ws',t,s,'Wes Streeting, UK Defence Secretary, 2026 · GOV.UK / Ministry of Defence');});
B('along with a group of Ukrainian pilots.','cb1',0.1,(t,l,s)=>{dim(.08);});
B('The next day came the missiles.','dn1',0.1,(t,l,s)=>{dim(.08);});
B('Zelensky met Burnham in Downing Street,','dh4',0.1,(t,l,s)=>{dim(.08);});
S('the fifth parliamentary summit of the Crimea Platform,',[17,49,3.6,3.9],(t,l,s)=>{gb(t,s.t0,{flag:'flag_gb'});ua(t,s.t0+.2,{flag:'flag_ua'});ru(t,s.t0+.2,{fa:.25});pin9(P9.cri,'CRIMEA',t,s.t0+.7,YL,{dy:-50});neon([P9.lon,[16,49],P9.cri],t,s.t0+1.0,1.4,YL,{w:5,dash:[14,9]});bottomTag('LONDON, 7 DEC · 70+ PARTICIPANTS · "CRIMEA IS UKRAINE"',t,s.t0+2.2);});
B('a gathering built around one message:','cp1',0.1,(t,l,s)=>{dim(.08);});
B('that Crimea is still Ukraine.','cp3',0.1,(t,l,s)=>{dim(.08);});
B('ukraine and a','cp5',0.1,(t,l,s)=>{dim(.08);});
B('on the fourteenth','cp2',0.1,(t,l,s)=>{dim(.08);});
S('Burnham took the floor at the G20 summit near Miami',[-35,42,2.1,2.3],(t,l,s)=>{liftId(US_,t,s.t0,'#ffffff',{h:4,fa:.25,lw:2});gb(t,s.t0+.2,{flag:'flag_gb'});ru(t,s.t0+.2,{fa:.3});pin9(P9.mia,'G20 · DORAL, MIAMI',t,s.t0+.6,YL,{dy:-50});route([P9.lon,[-40,45],P9.mia],t,s.t0+.9,1.5,'#ffffff');neon([P9.mos,[-20,60],P9.mia],t,s.t0+1.6,1.4,RUC,{w:4,dash:[10,10]});bottomTag('14 DEC 2026 · PUTIN JOINS BY VIDEO LINK',t,s.t0+2.4);});
B('with Vladimir Putin watching on a screen.','gp3',0.1,(t,l,s)=>{dim(.08);});
B('There is one person who could end the killing now','cc1',0.1,(t,l,s)=>{dim(.08);});
B('Putin, speaking by video link from Moscow,','gp4',0.1,(t,l,s)=>{dim(.08);});
B('had his own','gp5',0.1,(t,l,s)=>{dim(.08);});
B('I would like to point out','cd1',0.1,(t,l,s)=>{dim(.08);});
B('of Russian troops.','gp7',0.1,(t,l,s)=>{dim(.08);});
B('Almost five years of full-scale war say otherwise.','kw4',0.1,(t,l,s)=>{dim(.08);});
B('war say otherwise','kw2',0.1,(t,l,s)=>{dim(.08);});
S('So that\'s the ladder.',[22,52.5,3.6,3.9],(t,l,s)=>{gb(t,s.t0,{flag:'flag_gb'});ua(t,s.t0+.1,{fa:.35});ru(t,s.t0+.1,{fa:.3});pin9(P9.bry,'MAR · STRIKE',t,s.t0+.5,RUC,{dy:-50});pin9(P9.kyv,'AUG · BLUEPRINT',t,s.t0+1.2,YL,{dy:-50});pin9(P9.lon,'DEC · PACKAGE',t,s.t0+1.9,UK,{dy:-50});neon([P9.bry,P9.kyv,P9.lon],t,s.t0+.7,2.0,YL,{w:4,dash:[12,9]});});
B('A strike, a threat.','mb4',0.1,(t,l,s)=>{dim(.08);});
B('A blueprint, a threat.','ml3',0.1,(t,l,s)=>{dim(.08);});
B('A new package, a summit.','gp6',0.1,(t,l,s)=>{dim(.08);});
B('Every time Moscow raised its voice,','rf8',0.1,(t,l,s)=>{dim(.08);});
B('London answered with something more permanent.','dh2',0.1,(t,l,s)=>{dim(.08);});
B('Which brings us back to the first question.','gw1',0.1,(t,l,s)=>{dim(.08);tag('2 · WHY BRITAIN KEEPS CLIMBING',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('question why the','gw2',0.1,(t,l,s)=>{dim(.08);});
B('The answer was given, almost word for word,','lf4',0.1,(t,l,s)=>{dim(.08);});
B('for word on','rz1',0.1,(t,l,s)=>{dim(.08);});
B('spoke at the','lf1',0.1,(t,l,s)=>{dim(.08);});
S('In London, Britain\'s most senior military officer,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_kn',t,s,'Air Chief Marshal Sir Richard Knighton, RUSI Annual CDS Lecture, 14 Dec 2026 · RUSI');});
B('gave his annual lecture at the Royal United Services Institute.','rz2',0.1,(t,l,s)=>{dim(.08);});
B('services institute i\'m','rz3',0.1,(t,l,s)=>{dim(.08);});
B('I\'m probably undertaking increasingly assertive,','ce1',0.1,(t,l,s)=>{dim(.08);});
B('against NATO state.','rz4',0.1,(t,l,s)=>{dim(.08);});
B('He shared a declassified British intelligence assessment.','rz5',0.1,(t,l,s)=>{dim(.08);});
B('intelligence assessment it','iq7',0.1,(t,l,s)=>{dim(.08);});
B('It did not say Russia wants a war with NATO.','lf3',0.1,(t,l,s)=>{dim(.08);});
B('In fact, it said the opposite:','iq2',0.1,(t,l,s)=>{dim(.08);});
B('moscow almost certainly','lc4',0.1,(t,l,s)=>{dim(.08);});
B('direct military conflict','lf2',0.1,(t,l,s)=>{dim(.08);});
B('Its conclusion: in 2027,','rh1',0.1,(t,l,s)=>{dim(.08);});
B('putin will highly','zs5',0.1,(t,l,s)=>{dim(.08);});
B('his pressure on','zr3',0.1,(t,l,s)=>{dim(.08);});
B('and probably step up what Knighton called','iq5',0.1,(t,l,s)=>{dim(.08);});
B('called sub-threshold activity','zr5',0.1,(t,l,s)=>{dim(.08);});
B('against nato countries','lc2',0.1,(t,l,s)=>{dim(.08);});
B('Sabotage.','lc5',0.1,(t,l,s)=>{dim(.08);});
B('Cyber attacks.','zr4',0.1,(t,l,s)=>{dim(.08);});
B('Disinformation.','lc6',0.1,(t,l,s)=>{dim(.08);});
B('Everything short of open war.','iq6',0.1,(t,l,s)=>{dim(.08);});
B('And he gave numbers.','zr4',1.62,(t,l,s)=>{dim(.08);});
S('This year, Russia has fired a hundred and twenty Zircon hypersonic missiles.',[45,58,2.9,3.1],(t,l,s)=>{ru(t,s.t0,{fa:.2});bars9([['2025: ~10',10,GR],['2026: 120',120,RUC]],t,s.t0+.5,W/2-250,H-300,{bw:220,hmax:420});bottomTag('ZIRCON LAUNCHES · KNIGHTON, RUSI, 14 DEC 2026',t,s.t0+2.0);});
B('Last year, Knighton said, the figure barely reached double digits.','zs6',0.1,(t,l,s)=>{dim(.08);});
B('reached double digits','rh4',0.1,(t,l,s)=>{dim(.08);});
S('Russian short-range ballistic missile attacks are up forty-two percent.',[33,49.5,5.0,5.3],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua'});ru(t,s.t0+.2,{fa:.3});icon3('flagw_iskander',[38.5,51.5],90,t,s.t0+.5,{});bigLbl('+42%',[31,49.3],t,s.t0+.9,{size:120});bottomTag('SHORT-RANGE BALLISTIC MISSILE ATTACKS · 2026',t,s.t0+1.6);});
B('That is the British logic.','dh7',0.1,(t,l,s)=>{dim(.08);});
B('London has decided that Russia is going to escalate next year','iq4',0.1,(t,l,s)=>{dim(.08);});
B('year no matter','iq8',0.1,(t,l,s)=>{dim(.08);});
B('So the question is not whether to provoke Moscow.','lc3',0.1,(t,l,s)=>{dim(.08);});
B('It is whether Ukraine will be strong enough when the pressure comes.','su4',0.1,(t,l,s)=>{dim(.08);});
B('And Britain is already feeling that pressure at home.','lc1',0.1,(t,l,s)=>{dim(.08);});
B('feeling that pressure','gp8',0.1,(t,l,s)=>{dim(.08);});
B('In November, the Ministry of Defence and the domestic security service, MI5,','rh2',0.1,(t,l,s)=>{dim(.08);});
B('security service mi5','iq1',0.1,(t,l,s)=>{dim(.08);});
S('warned British companies that support Ukraine\'s military',[-2.2,53.6,5.7,6.0],(t,l,s)=>{gb(t,s.t0,{flag:'flag_gb'});pingsIn([-4.5,50.6,1.6,55.6],12,t,s.t0+.5,RUC,22,.12);icon3('flagw_factory',P9.ste,80,t,s.t0+1.0,{});bottomTag('MOD + MI5 · NOV 2026 · HIGHER RISK OF RUSSIAN SABOTAGE',t,s.t0+1.8);});
B('Not soldiers.','iq3',0.1,(t,l,s)=>{dim(.08);});
B('Companies.','gp2',0.1,(t,l,s)=>{dim(.08);});
B('The people who run the factories and drive the trucks.','zr6',0.1,(t,l,s)=>{dim(.08);});
B('drive the trucks','gp2',1.44,(t,l,s)=>{dim(.08);});
B('Russia called the accusations baseless.','kc6',0.1,(t,l,s)=>{dim(.08);});
B('But the list of incidents across Europe is long.','lf3',0.1,(t,l,s)=>{dim(.08);});
S('In September, Germany blamed Russia for an attempted drone attack',[10.4,51.2,5.6,5.9],(t,l,s)=>{liftId(DE_,t,s.t0,UK,{h:6,fa:.5,lw:3,flag:'flag_de'});icon3('flagw_drone',[11.5,51.8],80,t,s.t0+.6,{});ping([11.5,51.8],t,s.t0+1.0,RUC,50);bottomTag('SEP 2026 · ATTEMPTED DRONE ATTACK AT A GERMAN AIRPORT',t,s.t0+1.6);});
B('Britain\'s own spy chiefs at MI5 and MI6','lc4',0.1,(t,l,s)=>{dim(.08);});
B('mi6 have warned','lc2',0.1,(t,l,s)=>{dim(.08);});
B('aggression in recent','lc3',0.1,(t,l,s)=>{dim(.08);});
B('Zelensky added his own warning during his visit.','dh3',0.1,(t,l,s)=>{dim(.08);});
B('Russia, he said, sees Britain as a prime enemy','dh1',0.1,(t,l,s)=>{dim(.08);});
S('and plans to step up hybrid attacks on the financial systems',[5,50.8,5.0,5.3],(t,l,s)=>{gb(t,s.t0,{fa:.35});liftId(FR_,t,s.t0+.1,UK,{h:5,fa:.3,lw:2});liftId(DE_,t,s.t0+.1,UK,{h:5,fa:.3,lw:2});[['LONDON',P9.lon],['PARIS',P9.par],['FRANKFURT',P9.fra]].forEach(([n,p],i)=>{pin9(p,n,t,s.t0+.5+i*.3,YL,{dy:-50});ping(p,t,s.t0+.9+i*.3,RUC,40);});bottomTag('ZELENSKY: BRITAIN IS A "PRIME ENEMY" FOR MOSCOW',t,s.t0+2.0);});
B('So Britain is not arming Ukraine because it thinks the danger is low.','dh4',0.1,(t,l,s)=>{dim(.08);});
B('it thinks the','dh10',0.1,(t,l,s)=>{dim(.08);});
B('It is arming Ukraine because it thinks the danger is high.','ss7',0.1,(t,l,s)=>{dim(.08);});
B('the danger is','ss5',0.1,(t,l,s)=>{dim(.08);});
B('If you want to see where this ladder goes next, subscribe to Terrafile.','mb2',0.1,(t,l,s)=>{dim(.08);});
B('subscribe to terrafile','mb15',0.1,(t,l,s)=>{dim(.08);});
B('follow this story','mb7',0.1,(t,l,s)=>{dim(.08);});
B('Now, to the second question.','gc11',0.1,(t,l,s)=>{dim(.08);tag('3 · WHAT THE MISSILES DO',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('can these missiles','gc1',0.1,(t,l,s)=>{dim(.08);});
B('Storm Shadow is about five metres long','ml5',0.1,(t,l,s)=>{dim(.08);});
B('weighs around thirteen','ml10',0.1,(t,l,s)=>{dim(.08);});
B('It flies just below the speed of sound','pz2',0.1,(t,l,s)=>{dim(.08);});
B('sound slower than','py3',0.1,(t,l,s)=>{dim(.08);});
B('much harder to','gb1',0.1,(t,l,s)=>{dim(.08);});
B('After launch, it drops low and hugs the ground,','ms7',0.1,(t,l,s)=>{dim(.08);});
B('ground following hills','ms3',0.1,(t,l,s)=>{dim(.08);});
B('so radar picks it up as late as possible.','rf9',0.1,(t,l,s)=>{dim(.08);});
B('It finds its way with more than one system at once:','ms2',0.1,(t,l,s)=>{dim(.08);});
B('once its own','ms10',0.1,(t,l,s)=>{dim(.08);});
B('satellite navigation and','ms9',0.1,(t,l,s)=>{dim(.08);});
B('terrain it compares','ye1',0.1,(t,l,s)=>{dim(.08);});
B('So if Russia jams the satellite signal,','gc12',0.1,(t,l,s)=>{dim(.08);});
B('the missile still','gc7',0.1,(t,l,s)=>{dim(.08);});
B('In the final seconds, an infrared seeker switches on','ml8',0.1,(t,l,s)=>{dim(.08);});
B('switches on and','ml2',0.1,(t,l,s)=>{dim(.08);});
B('with an image','ml1',0.1,(t,l,s)=>{dim(.08);});
B('Then comes the part Russian commanders fear most.','gc10',0.1,(t,l,s)=>{dim(.08);});
B('The warhead works in two stages.','gb4',0.1,(t,l,s)=>{dim(.08);});
B('A first charge punches a hole through concrete or earth.','py1',0.1,(t,l,s)=>{dim(.08);});
B('through concrete or','gc13',0.1,(t,l,s)=>{dim(.08);});
B('The main charge follows it inside','ml7',0.1,(t,l,s)=>{dim(.08);});
B('and explodes there','or3',0.1,(t,l,s)=>{dim(.08);});
B('It was designed for bunkers, command posts and hardened factories.','gb3',0.1,(t,l,s)=>{dim(.08);});
B('posts and hardened','oa2',0.1,(t,l,s)=>{dim(.08);});
S('The export version Ukraine is believed to use has a range of around two hundred and fifty kilometres.',[35.5,51.4,5.6,5.9],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua'});ru(t,s.t0+.2,{fa:.3});pin9(P9.su,'LAUNCH AREA (ILLUSTRATIVE)',t,s.t0+.5,YL,{dy:-50});ringKm(P9.su,250,t,s.t0+.9,YL,{dash:[14,10]});pin9(P9.bry,'BRYANSK',t,s.t0+1.6,RUC,{dy:-50});bottomTag('STORM SHADOW EXPORT RANGE ≈ 250 KM',t,s.t0+1.8);});
B('territory and into russian border','ye2',0.1,(t,l,s)=>{dim(.08);});
B('regions like bryansk','oa3',0.1,(t,l,s)=>{dim(.08);});
B('But there is a catch.','su2',0.1,(t,l,s)=>{dim(.08);});
B('Storm Shadow can only be fired from an aircraft.','sp1',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s main launcher is the Soviet-era Su-24 bomber,','su6',0.1,(t,l,s)=>{dim(.08);});
B('era su-24 bomber','su9',0.1,(t,l,s)=>{dim(.08);});
B('to carry a','su7',0.1,(t,l,s)=>{dim(.08);});
B('Every one of those aircraft is old,','gc6',0.1,(t,l,s)=>{dim(.08);});
B('and every one','or2',0.1,(t,l,s)=>{dim(.08);});
B('So Ukraine does not waste Storm Shadows on ordinary targets.','sp2',0.1,(t,l,s)=>{dim(.08);});
B('storm shadows on','py2',0.1,(t,l,s)=>{dim(.08);});
B('Look at what it has hit this autumn.','gb7',0.1,(t,l,s)=>{dim(.08);});
B('On the twenty-third of October,','or1',0.1,(t,l,s)=>{dim(.08);});
S('the Proton-Electrotex plant in Oryol.',[36.07,52.97,7.2,7.5],(t,l,s)=>{ru(t,s.t0,{fa:.25});pin9(P9.ory,'PROTON-ELECTROTEX · ORYOL',t,s.t0+.4,RUC,{dy:-60});icon3('flagw_factory',P9.ory,90,t,s.t0+.8,{});const p=pr(P9.ory);boom(p[0],p[1],t,s.t0+1.2);bottomTag('23 OCT 2026 · MICROCHIP WORKSHOP (UKRAINE SAYS DESTROYED)',t,s.t0+1.8);});
B('Ukraine says its main microchip workshop was destroyed','oa1',0.1,(t,l,s)=>{dim(.08);});
B('destroyed a factory','oa4',0.1,(t,l,s)=>{dim(.08);});
B('missiles and air','rf6',0.1,(t,l,s)=>{dim(.08);});
B('Two days later, on the twenty-fifth of October,','ye3',0.1,(t,l,s)=>{dim(.08);});
S('the Energia plant in Yelets, about three hundred kilometres from the Ukrainian border.',[37.8,51.5,6.0,6.3],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0+.1,{fa:.3});pin9(P9.yel,'ENERGIA · YELETS',t,s.t0+.5,RUC,{dy:-56});icon3('flagw_factory',P9.yel,80,t,s.t0+.9,{});ruler(P9.yelb,P9.yel,'≈300 KM',t,s.t0+1.3,YL);bottomTag('25 OCT 2026 · BATTERIES FOR GLIDE-BOMB KITS & ISKANDER',t,s.t0+2.0);});
B('Ukraine\'s General Staff calls it the only factory in Russia','ye4',0.1,(t,l,s)=>{dim(.08);});
B('in russia that','pz1',0.1,(t,l,s)=>{dim(.08);});
B('kits fitted to','gc5',0.1,(t,l,s)=>{dim(.08);});
B('It also makes batteries for Iskander missiles.','gb2',0.1,(t,l,s)=>{dim(.08);});
B('missiles ukraine\'s air','gb6',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s Air Force confirmed it used Storm Shadow there,','rf7',0.1,(t,l,s)=>{dim(.08);});
B('shadow there with','rf3',0.1,(t,l,s)=>{dim(.08);});
B('hits on two','gc4',0.1,(t,l,s)=>{dim(.08);});
S('Do you see the pattern?',[36.4,52.6,6.3,6.6],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.3});pin9(P9.bry,'BRYANSK · CHIPS',t,s.t0+.5,RUC,{dy:-50});pin9(P9.ory,'ORYOL · CHIPS',t,s.t0+1.1,RUC,{dy:-50});pin9(P9.yel,'YELETS · BATTERIES',t,s.t0+1.7,RUC,{dy:-50});neon([P9.bry,P9.ory,P9.yel],t,s.t0+.8,1.8,YL,{w:4,dash:[12,9]});});
B('Ukraine is not trying to destroy every Russian missile.','gb5',0.1,(t,l,s)=>{dim(.08);});
B('every russian missile','gc2',0.1,(t,l,s)=>{dim(.08);});
B('It is going after the small parts that every missile needs.','rf10',0.1,(t,l,s)=>{dim(.08);});
B('that every missile','gc3',0.1,(t,l,s)=>{dim(.08);});
B('A glide bomb is one of Russia\'s most effective weapons at the front.','gc9',0.1,(t,l,s)=>{dim(.08);});
B('most effective weapons','gc8',0.1,(t,l,s)=>{dim(.08);});
B('But a glide bomb without a working guidance kit is just a bomb.','pz3',0.1,(t,l,s)=>{dim(.08);});
B('kit is just','gc11',0.1,(t,l,s)=>{dim(.08);});
B('And a guidance kit without a battery is just metal.','gb4',0.1,(t,l,s)=>{dim(.08);});
B('is just metal','gb1',0.1,(t,l,s)=>{dim(.08);});
B('That is why a few dozen missiles can matter more than their number suggests.','ss4',0.1,(t,l,s)=>{dim(.08);});
B('more than their','ss2',0.1,(t,l,s)=>{dim(.08);});
B('Not because they win battles.','gc13',0.1,(t,l,s)=>{dim(.08);});
B('Because they make Russia\'s factories slower,','bk1',0.1,(t,l,s)=>{dim(.08);});
B('its air defences','bk5',0.1,(t,l,s)=>{dim(.08);});
B('And that stretch is Putin\'s real problem.','pz1',0.1,(t,l,s)=>{dim(.08);});
S('Russia can protect some of its factories with air defence.',[36.6,51.8,5.5,5.8],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.35});[P9.bry,P9.ory,P9.yel].forEach((p,i)=>{pin9(p,'',t,s.t0+.3+i*.2,RUC,{dy:-40});ring9(p,60,t,s.t0+.6+i*.25,NB,{});});xmark([36.5,49.3],t,s.t0+1.8,30,RUC);bottomTag('GUARD THE FACTORIES — OR THE FRONT?',t,s.t0+2.0);});
S('Every air defence battery moved to guard a plant',[37,51.2,5.6,5.9],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.35});pin9(P9.ory,'ORYOL',t,s.t0+.3,RUC,{dy:-50});pin9(P9.yel,'YELETS',t,s.t0+.5,RUC,{dy:-50});mover('flagw_radar_dish',[[37.6,49.4],[37.0,51.0],P9.ory],t,s.t0+.8,1.8,NB,{L:60});mover('flagw_radar_dish',[[38.4,49.2],[38.6,51.0],P9.yel],t,s.t0+1.0,1.8,NB,{L:60});xmark([38.0,49.3],t,s.t0+2.8,30,RUC);bottomTag('ONE LESS SHIELD OVER THE FRONT',t,s.t0+2.8);});
B('Now, here is the part most coverage misses.','an3',0.1,(t,l,s)=>{dim(.08);tag('4 · THE REAL WEAPON',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('The missiles are only the headline.','fx5',0.1,(t,l,s)=>{dim(.08);});
B('Go back to that air base in Oxfordshire.','rt2',0.1,(t,l,s)=>{dim(.08);});
B('The pilots Zelensky met there are part of Operation Interflex,','an7',0.1,(t,l,s)=>{dim(.08);});
B('operation interflex britain\'s','an5',0.1,(t,l,s)=>{dim(.08);});
B('training programme for','an6',0.1,(t,l,s)=>{dim(.08);});
S('Since June 2022, Interflex has trained around sixty-seven thousand Ukrainian personnel,',[-2.2,53.6,5.5,5.8],(t,l,s)=>{gb(t,s.t0,{flag:'flag_gb'});bigLbl('67,000',[-2.0,53.9],t,s.t0+.5,{size:120});bottomTag('OPERATION INTERFLEX · INCLUDING 11,000 INSTRUCTORS',t,s.t0+1.4);});
B('military instructors and it is','fx6',0.1,(t,l,s)=>{dim(.08);});
B('And it is changing.','if3',0.1,(t,l,s)=>{dim(.08);});
B('It is moving from infantry training to specialist skills:','ig2',0.1,(t,l,s)=>{dim(.08);});
B('specialist skills aviation','ig3',0.1,(t,l,s)=>{dim(.08);});
B('medicine engineering the','ig4',0.1,(t,l,s)=>{dim(.08);});
B('The pilots at Brize Norton arrived with flying experience.','rt3',0.1,(t,l,s)=>{dim(.08);});
B('with flying experience','if5',0.1,(t,l,s)=>{dim(.08);});
B('Britain is training them to become instructors','an8',0.1,(t,l,s)=>{dim(.08);});
B('ukraine can train','mf4',0.1,(t,l,s)=>{dim(.08);});
S('Their next stage is in Canada, and then the United States.',[-45,47,2.3,2.5],(t,l,s)=>{gb(t,s.t0,{flag:'flag_gb'});liftId(CA_,t,s.t0+.2,UK,{h:4,fa:.3,lw:2});liftId(US_,t,s.t0+.2,UK,{h:4,fa:.3,lw:2,flag:'flag_us'});route([P9.bzn,[-40,52],P9.ott],t,s.t0+.6,1.4,'#ffffff');route([P9.ott,P9.dc],t,s.t0+2.0,.8,'#ffffff');bottomTag('UK → CANADA → USA · PILOT INSTRUCTORS FOR UKRAINE',t,s.t0+2.2);});
B('New groups are already planned for next year.','an2',0.1,(t,l,s)=>{dim(.08);});
B('Put that together with the August decision on the missile data,','kv9',0.1,(t,l,s)=>{dim(.08);});
B('missile data and','kv11',0.1,(t,l,s)=>{dim(.08);});
B('shape of britain\'s','mf5',0.1,(t,l,s)=>{dim(.08);});
B('A missile package runs out.','an9',0.1,(t,l,s)=>{dim(.08);});
B('A trained instructor doesn\'t.','an10',0.1,(t,l,s)=>{dim(.08);});
B('A blueprint doesn\'t.','fx3',0.1,(t,l,s)=>{dim(.08);});
B('Britain is helping Ukraine build things that Russia cannot simply wait out.','ig5',0.1,(t,l,s)=>{dim(.08);});
B('that russia cannot','ig1',0.1,(t,l,s)=>{dim(.08);});
B('That may be the most dangerous thing London is giving Kyiv.','kw1',0.1,(t,l,s)=>{dim(.08);});
B('thing london is','kw7',0.1,(t,l,s)=>{dim(.08);});
B('Now, it would not be fair to stop there.','kt2',0.1,(t,l,s)=>{dim(.08);tag('5 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('there is another','kw8',0.1,(t,l,s)=>{dim(.08);});
B('At the G20, Burnham did not only challenge Putin.','kw9',0.1,(t,l,s)=>{dim(.08);});
B('not only challenge','kt1',0.1,(t,l,s)=>{dim(.08);});
B('He also said Britain is not seeking escalation,','kt6',0.1,(t,l,s)=>{dim(.08);});
B('or russia\'s strategic','dn10',0.1,(t,l,s)=>{dim(.08);});
B('Some critics at home called that too soft.','wl1',0.1,(t,l,s)=>{dim(.08);});
B('Others saw a deliberate message:','kt3',0.1,(t,l,s)=>{dim(.08);});
B('wants the war','kw6',0.1,(t,l,s)=>{dim(.08);});
B('to collapse which','kt4',0.1,(t,l,s)=>{dim(.08);});
B('putin\'s favourite arguments','dn2',0.1,(t,l,s)=>{dim(.08);});
B('out to destroy','kt5',0.1,(t,l,s)=>{dim(.08);});
B('Moscow, for its part, says it is Britain that is escalating','kw5',0.1,(t,l,s)=>{dim(.08);});
B('escalating that by','zk1',0.1,(t,l,s)=>{dim(.08);});
B('and sharing missile','zk2',0.1,(t,l,s)=>{dim(.08);});
B('has become a','dn7',0.1,(t,l,s)=>{dim(.08);});
B('And Russia\'s threats have not been empty.','zr5',0.1,(t,l,s)=>{dim(.08);});
B('Its strikes on Ukraine have grown,','ik1',0.1,(t,l,s)=>{dim(.08);});
B('britain\'s own intelligence','gp7',0.1,(t,l,s)=>{dim(.08);});
B('covert operations in','gp1',0.1,(t,l,s)=>{dim(.08);});
B('And there is a pause on the horizon.','kt1',0.1,(t,l,s)=>{dim(.08);});
B('horizon on the','kt2',0.1,(t,l,s)=>{dim(.08);});
B('same day as','kt6',0.1,(t,l,s)=>{dim(.08);});
S('Russia\'s Defence Ministry announced three holiday ceasefires,',[34,50,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0+.1,{flag:'flag_ua'});[['DEC 24–26',-120],['DEC 31–JAN 2',0],['JAN 6–8',120]].forEach(([s_,dy],i)=>{if(t>s.t0+.6+i*.5)tagLbl(s_,W/2-160,H/2-60+dy,'#ffffff',A(t,s.t0+.6+i*.5,.3));});bottomTag('48-HOUR TRUCES · ANNOUNCED 14 DEC 2026',t,s.t0+2.2);});
B('first to january second and','cc1',0.1,(t,l,s)=>{dim(.08);});
B('Moscow warned it would respond if Ukraine did not do the same.','kc5',0.1,(t,l,s)=>{dim(.08);});
B('did not do','kc3',0.1,(t,l,s)=>{dim(.08);});
B('Zelensky has said Kyiv supports the holiday truces.','kt3',0.1,(t,l,s)=>{dim(.08);});
B('Any pause that saves lives is worth having.','kw2',0.1,(t,l,s)=>{dim(.08);});
B('lives is worth','kw7',0.1,(t,l,s)=>{dim(.08);});
B('But add it up: six days of quiet.','kt4',0.1,(t,l,s)=>{dim(.08);chip('6 DAYS',0,330,t,s.t0+0.4,C.amber);});
B('of quiet burnham','kt5',0.1,(t,l,s)=>{dim(.08);});
B('Burnham asked for a permanent ceasefire.','gp2',0.1,(t,l,s)=>{dim(.08);});
B('Putin offered a holiday calendar.','dn3',0.1,(t,l,s)=>{dim(.08);});
S('And the first British missiles of the new package',[15,51.5,3.8,4.1],(t,l,s)=>{gb(t,s.t0,{flag:'flag_gb'});ua(t,s.t0+.2,{flag:'flag_ua'});ru(t,s.t0+.2,{fa:.25});neon([P9.lon,[15,53],P9.kyv],t,s.t0+.6,1.4,YL,{w:5,dash:[14,9]});icon3('flagw_cruise',P9.kyv,80,t,s.t0+1.8,{});bottomTag('NEW PACKAGE: DELIVERIES FROM JANUARY 2027 · LAST TRUCE ENDS 8 JAN',t,s.t0+2.0);});
B('So here are three signals to watch.','mf9',0.1,(t,l,s)=>{dim(.08);tag('6 · THREE SIGNALS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('First: the first strike of 2027.','mf2',0.1,(t,l,s)=>{dim(.08);chip('SIGNAL 1',0,330,t,s.t0+0.4,C.amber);});
B('If Storm Shadow hits another plant in January or February,','mf6',0.1,(t,l,s)=>{dim(.08);});
B('or february the','mf3',0.1,(t,l,s)=>{dim(.08);});
B('arrived and so','bw1',0.1,(t,l,s)=>{dim(.08);});
B('of moscow\'s threats','bw2',0.1,(t,l,s)=>{dim(.08);});
B('Second: Russia\'s answer outside Ukraine.','lf4',0.1,(t,l,s)=>{dim(.08);chip('SIGNAL 2',0,330,t,s.t0+0.4,C.amber);});
B('knighton expects more','lf1',0.1,(t,l,s)=>{dim(.08);});
B('sub threshold attacks','lf2',0.1,(t,l,s)=>{dim(.08);});
B('Watch for incidents at British defence companies,','rh2',0.1,(t,l,s)=>{dim(.08);});
B('at the firms','rh1',0.1,(t,l,s)=>{dim(.08);});
B('And third: the assembly line.','mc2',0.1,(t,l,s)=>{dim(.08);chip('SIGNAL 3',0,330,t,s.t0+0.4,C.amber);});
B('If Ukraine and France announce the first Storm Shadow or SCALP missiles','ml3',0.1,(t,l,s)=>{dim(.08);});
B('storm shadow or','ml11',0.1,(t,l,s)=>{dim(.08);});
B('built on ukrainian','ml9',0.1,(t,l,s)=>{dim(.08);});
B('ladder changes for','ml4',0.1,(t,l,s)=>{dim(.08);});
B('Russia can count missiles that arrive by plane.','rf5',0.1,(t,l,s)=>{dim(.08);});
B('It cannot count missiles that are made at home.','mf6',0.1,(t,l,s)=>{dim(.08);});
B('at home moscow','mf8',0.1,(t,l,s)=>{dim(.08);});
B('Moscow set out to scare London into backing off.','lc5',0.1,(t,l,s)=>{dim(.08);});
B('Instead, Britain has tied itself more closely to Ukraine','kv11',0.1,(t,l,s)=>{dim(.08);});
B('to ukraine than','kv5',0.1,(t,l,s)=>{dim(.08);});
B('with missiles, with blueprints, and with the pilots','rt5',0.1,(t,l,s)=>{dim(.08);});
B('who will fly','rt1',0.1,(t,l,s)=>{dim(.08);});
B('So here is my question for you.','lc5',1.44,(t,l,s)=>{dim(.08);});
B('Is Britain right to keep climbing that ladder','su9',0.1,(t,l,s)=>{dim(.08);});
B('or is it','su3',0.1,(t,l,s)=>{dim(.08);});
B('for tell me','su5',0.1,(t,l,s)=>{dim(.08);});
B('And if you want the next deep dive the moment this story moves, subscribe to Terrafile.','mb13',0.1,(t,l,s)=>{dim(.08);});
B('story moves subscribe','mb14',0.1,(t,l,s)=>{dim(.08);});
