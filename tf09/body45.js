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
// ======================= TF09 MAPS — EU SANCTIONS LOCKED TO 2029 =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',GR='#9aa4b2',UK='#3d8bff',EUB='#2f6bff',RU_='643',UA_='804',GB_='826',US_='840',BY_='112',HU_='348',SK_='703',BG_='100',KG_='417',IR_='364',BE_='056',FI_='246',EE_='233',DK_='208',PL_='616';
const EU27=['040','056','100','191','196','203','208','233','246','250','276','300','348','372','380','428','440','442','470','528','616','620','642','703','705','724','752'];
Object.assign(P9,{mia:[-80.35,25.81],kyv:[30.52,50.45],bru:[4.37,50.85],mos:[37.62,55.75],min:[27.56,53.9],bud:[19.04,47.5],sof:[23.32,42.7],bis:[74.6,42.87],prm:[56.23,58.0],rya:[39.73,54.63],hom:[30.98,52.44],pri:[28.62,60.36],ust:[28.4,59.68],tal:[24.75,59.44],hel:[24.94,60.17],cph:[12.57,55.68],was:[-77.04,38.9],kha:[36.23,49.99],zap:[35.14,47.84],don:[37.8,48.0]});
function eu(t,t0,o={}){EU27.forEach((c,i)=>liftId(c,t,t0+(o.st??0.02)*i,o.col||EUB,{h:o.h??4,fa:o.fa??.45,lw:2,flag:o.flag?undefined:null}));}
function ru(t,t0,o={}){liftId(RU_,t,t0,o.col||RUC,{h:6,fa:o.fa??.35,lw:2,flag:o.flag});}
function ua(t,t0,o={}){liftId(UA_,t,t0,o.col||YL,{h:5,fa:o.fa??.4,lw:2,flag:o.flag});}
function by(t,t0,o={}){liftId(BY_,t,t0,o.col||'#ff7a3c',{h:6,fa:o.fa??.4,lw:2,flag:o.flag});}
function hu(t,t0,o={}){liftId(HU_,t,t0,o.col||YL,{h:8,fa:o.fa??.55,lw:3,flag:o.flag});}
function us(t,t0,o={}){liftId(US_,t,t0,o.col||'#e8eef6',{h:5,fa:o.fa??.35,lw:2,flag:o.flag});}
function ringKm(ll,km,t,t0,col,o={}){const a=pr(ll),b=pr([ll[0],ll[1]+km/111]);ring9(ll,Math.hypot(a[0]-b[0],a[1]-b[1]),t,t0,col,o);}
function bottomTag(s,t,t0){if(t>t0)tagLbl(s,W/2,H-150,YL,A(t,t0,.3));}
const SHADOW=[P9.pri,[26.5,59.9],[23.0,59.4],[20.0,58.0],[18.5,56.0],[14.8,55.2],[12.8,55.6],[11.0,57.2],[9.5,57.9],[6.0,57.5]];
const DRUZ=[[49.0,53.2],[40.0,53.0],[33.0,52.7],[27.6,52.1],[24.0,51.6],[22.2,48.6],[19.9,47.6]];
// ---- HOOK ----
// ---- PART 1 ----
// ---- PART 2 ----
// ---- PART 3 ----
// ---- PART 4 ----
// ---- PART 5 ----
// ---- SIGNALS ----

Object.assign(V,{ec2:['foot/tf09/ec2.mp4','Europa building, Council of the EU, Brussels, Dec 2026 · EU Audiovisual Service'],ec1:['foot/tf09/ec1.mp4','Europa building, Council of the EU, Brussels, Dec 2026 · EU Audiovisual Service'],kc4:['foot/tf09/kc4.mp4','The Kremlin\'s Spasskaya tower (illustrative)'],tp1:['foot/tf09/tp1.mp4','Trump\'s G20 closing news conference, Miami, 15 Dec 2026 · The White House'],tp2:['foot/tf09/tp2.mp4','Trump\'s G20 closing news conference, Miami, 15 Dec 2026 · The White House'],tp4:['foot/tf09/tp4.mp4','Trump\'s G20 closing news conference, Miami, 15 Dec 2026 · The White House'],ca1:['foot/tf09/ca1.mp4','Donald Trump, G20 closing news conference, Doral, Miami, 15 Dec 2026 · The White House'],hl2:['foot/tf09/hl2.mp4','G20 Leaders\' Summit, Trump National Doral, Miami, Dec 2026 · The White House'],hl3:['foot/tf09/hl3.mp4','G20 Leaders\' Summit, Trump National Doral, Miami, Dec 2026 · The White House'],hl8:['foot/tf09/hl8.mp4','G20 Leaders\' Summit, Trump National Doral, Miami, Dec 2026 · The White House'],hl5:['foot/tf09/hl5.mp4','G20 Leaders\' Summit, Trump National Doral, Miami, Dec 2026 · The White House'],lv2:['foot/tf09/lv2.mp4','Sergei Lavrov at the G20 plenary, Miami, Dec 2026 · The White House'],lv4:['foot/tf09/lv4.mp4','Sergei Lavrov at the G20 plenary, Miami, Dec 2026 · The White House'],pu1:['foot/tf09/pu1.mp4','Putin addresses the G20 by video link, Dec 2026 · Kremlin'],sg1:['foot/tf09/sg1.mp4','EU–Ukraine Defence Industrial Partnership signing, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],sm2:['foot/tf09/sm2.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],zw5:['foot/tf09/zw5.mp4','Zelensky welcomed by Costa and von der Leyen, Brussels, 17 Dec 2026 · EU Audiovisual Service'],zw3:['foot/tf09/zw3.mp4','Zelensky welcomed by Costa and von der Leyen, Brussels, 17 Dec 2026 · EU Audiovisual Service'],nt1:['foot/tf09/nt1.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],eu3:['foot/tf09/eu3.mp4','Berlaymont, European Commission, Brussels, Dec 2026 · EU Audiovisual Service'],eu5:['foot/tf09/eu5.mp4','Berlaymont, European Commission, Brussels, Dec 2026 · EU Audiovisual Service'],eu4:['foot/tf09/eu4.mp4','Berlaymont, European Commission, Brussels, Dec 2026 · EU Audiovisual Service'],ex2:['foot/tf09/ex2.mp4','Berlaymont, European Commission, Brussels, Dec 2026 · EU Audiovisual Service'],fc1:['foot/tf09/fc1.mp4','Foreign Affairs Council chaired by Kaja Kallas, Brussels, 14 Dec 2026 · Council of the EU'],fc5:['foot/tf09/fc5.mp4','Foreign Affairs Council chaired by Kaja Kallas, Brussels, 14 Dec 2026 · Council of the EU'],cb1:['foot/tf09/cb1.mp4','Kaja Kallas after the Foreign Affairs Council, Brussels, 14 Dec 2026 · EU Audiovisual Service'],ec3:['foot/tf09/ec3.mp4','Europa building, Council of the EU, Brussels, Dec 2026 · EU Audiovisual Service'],ec4:['foot/tf09/ec4.mp4','Europa building, Council of the EU, Brussels, Dec 2026 · EU Audiovisual Service'],mf1:['foot/tf09/mf1.mp4','Russian Finance Ministry, Ilyinka street, Moscow (archive, 2022 · illustrative)'],mf4:['foot/tf09/mf4.mp4','Russian Finance Ministry, Ilyinka street, Moscow (archive, 2022 · illustrative)'],kr1:['foot/tf09/kr1.mp4','The Kremlin, Moscow, winter (illustrative)'],hl4:['foot/tf09/hl4.mp4','G20 Leaders\' Summit, Trump National Doral, Miami, Dec 2026 · The White House'],hl6:['foot/tf09/hl6.mp4','G20 Leaders\' Summit, Trump National Doral, Miami, Dec 2026 · The White House'],hl7:['foot/tf09/hl7.mp4','G20 Leaders\' Summit, Trump National Doral, Miami, Dec 2026 · The White House'],za1:['foot/tf09/za1.mp4','Zelensky arrives at the Europa building, Brussels, 17 Dec 2026 · EU Audiovisual Service'],za2:['foot/tf09/za2.mp4','Zelensky arrives at the Europa building, Brussels, 17 Dec 2026 · EU Audiovisual Service'],za3:['foot/tf09/za3.mp4','Zelensky arrives at the Europa building, Brussels, 17 Dec 2026 · EU Audiovisual Service'],ex5:['foot/tf09/ex5.mp4','Berlaymont, European Commission, Brussels, Dec 2026 · EU Audiovisual Service'],nt4:['foot/tf09/nt4.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],zw1:['foot/tf09/zw1.mp4','Zelensky welcomed by Costa and von der Leyen, Brussels, 17 Dec 2026 · EU Audiovisual Service'],cc1:['foot/tf09/cc1.mp4','Zelensky welcomed by Costa and von der Leyen, Brussels, 17 Dec 2026 · EU Audiovisual Service'],ar1:['foot/tf09/ar1.mp4','Zelensky arrives at the European Council, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],ar4:['foot/tf09/ar4.mp4','Zelensky arrives at the European Council, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],zw6:['foot/tf09/zw6.mp4','Zelensky welcomed by Costa and von der Leyen, Brussels, 17 Dec 2026 · EU Audiovisual Service'],zw2:['foot/tf09/zw2.mp4','Zelensky welcomed by Costa and von der Leyen, Brussels, 17 Dec 2026 · EU Audiovisual Service'],ar5:['foot/tf09/ar5.mp4','Zelensky arrives at the European Council, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],ar3:['foot/tf09/ar3.mp4','Zelensky arrives at the European Council, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],ar6:['foot/tf09/ar6.mp4','Zelensky arrives at the European Council, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],sm3:['foot/tf09/sm3.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],sm4:['foot/tf09/sm4.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],sm5:['foot/tf09/sm5.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],sm7:['foot/tf09/sm7.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],sm6:['foot/tf09/sm6.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],eu1:['foot/tf09/eu1.mp4','Berlaymont, European Commission, Brussels, Dec 2026 · EU Audiovisual Service'],eu2:['foot/tf09/eu2.mp4','Berlaymont, European Commission, Brussels, Dec 2026 · EU Audiovisual Service'],nu10:['foot/tf09/nu10.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],sg2:['foot/tf09/sg2.mp4','EU–Ukraine Defence Industrial Partnership signing, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],sn2:['foot/tf09/sn2.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],ex7:['foot/tf09/ex7.mp4','Berlaymont, European Commission, Brussels, Dec 2026 · EU Audiovisual Service'],pm8:['foot/tf09/pm8.mp4','Patriot launcher (archive, 2024 · illustrative, not a PURL delivery) · DVIDS'],dm5:['foot/tf09/dm5.mp4','Ukrainian interceptor drone production (Jan 2026) · Ukrainian Ministry of Defence'],sn3:['foot/tf09/sn3.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],sn1:['foot/tf09/sn1.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],dr1:['foot/tf09/dr1.mp4','Ukrainian Sting interceptor drone (archive, 2025) · Wild Hornets'],dr4:['foot/tf09/dr4.mp4','Ukrainian Sting interceptor drone (archive, 2025) · Wild Hornets'],nu8:['foot/tf09/nu8.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],sg4:['foot/tf09/sg4.mp4','EU–Ukraine Defence Industrial Partnership signing, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],ct1:['foot/tf09/ct1.mp4','Zelensky at the European Council meeting, Brussels, Dec 2026 · Office of the President of Ukraine'],nt6:['foot/tf09/nt6.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],nu5:['foot/tf09/nu5.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],pm3:['foot/tf09/pm3.mp4','Patriot launcher (archive, 2024 · illustrative, not a PURL delivery) · DVIDS'],nt9:['foot/tf09/nt9.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],ct3:['foot/tf09/ct3.mp4','Zelensky at the European Council meeting, Brussels, Dec 2026 · Office of the President of Ukraine'],ct4:['foot/tf09/ct4.mp4','Zelensky at the European Council meeting, Brussels, Dec 2026 · Office of the President of Ukraine'],ct2:['foot/tf09/ct2.mp4','Zelensky at the European Council meeting, Brussels, Dec 2026 · Office of the President of Ukraine'],ct5:['foot/tf09/ct5.mp4','Zelensky at the European Council meeting, Brussels, Dec 2026 · Office of the President of Ukraine'],nt5:['foot/tf09/nt5.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],pm2:['foot/tf09/pm2.mp4','Patriot launcher (archive, 2024 · illustrative, not a PURL delivery) · DVIDS'],sg3:['foot/tf09/sg3.mp4','EU–Ukraine Defence Industrial Partnership signing, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],sn6:['foot/tf09/sn6.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],ex3:['foot/tf09/ex3.mp4','Berlaymont, European Commission, Brussels, Dec 2026 · EU Audiovisual Service'],nt8:['foot/tf09/nt8.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],nt2:['foot/tf09/nt2.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],nt7:['foot/tf09/nt7.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],nt10:['foot/tf09/nt10.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],nt11:['foot/tf09/nt11.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],nt3:['foot/tf09/nt3.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],sg5:['foot/tf09/sg5.mp4','EU–Ukraine Defence Industrial Partnership signing, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],sn5:['foot/tf09/sn5.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],pm5:['foot/tf09/pm5.mp4','Patriot launcher (archive, 2024 · illustrative, not a PURL delivery) · DVIDS'],pm1:['foot/tf09/pm1.mp4','Patriot launcher (archive, 2024 · illustrative, not a PURL delivery) · DVIDS'],pm4:['foot/tf09/pm4.mp4','Patriot launcher (archive, 2024 · illustrative, not a PURL delivery) · DVIDS'],nu6:['foot/tf09/nu6.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],nu3:['foot/tf09/nu3.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],pm7:['foot/tf09/pm7.mp4','Patriot launcher (archive, 2024 · illustrative, not a PURL delivery) · DVIDS'],sg6:['foot/tf09/sg6.mp4','EU–Ukraine Defence Industrial Partnership signing, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],ex4:['foot/tf09/ex4.mp4','Berlaymont, European Commission, Brussels, Dec 2026 · EU Audiovisual Service'],nu9:['foot/tf09/nu9.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],nu7:['foot/tf09/nu7.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],ar2:['foot/tf09/ar2.mp4','Zelensky arrives at the European Council, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],nu1:['foot/tf09/nu1.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],sn7:['foot/tf09/sn7.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],zw4:['foot/tf09/zw4.mp4','Zelensky welcomed by Costa and von der Leyen, Brussels, 17 Dec 2026 · EU Audiovisual Service'],kr2:['foot/tf09/kr2.mp4','The Kremlin, Moscow, winter (illustrative)'],kr3:['foot/tf09/kr3.mp4','The Kremlin, Moscow, winter (illustrative)'],fc2:['foot/tf09/fc2.mp4','Foreign Affairs Council chaired by Kaja Kallas, Brussels, 14 Dec 2026 · Council of the EU'],fc3:['foot/tf09/fc3.mp4','Foreign Affairs Council chaired by Kaja Kallas, Brussels, 14 Dec 2026 · Council of the EU'],fc4:['foot/tf09/fc4.mp4','Foreign Affairs Council chaired by Kaja Kallas, Brussels, 14 Dec 2026 · Council of the EU'],ru5:['foot/tf09/ru5.mp4','Russian marines, Baltic Fleet exercise (archive, 2019 · illustrative) · Russian MoD'],bh4:['foot/tf09/bh4.mp4','Finnish coast guard patrol, Gulf of Finland (archive, 2019 · illustrative) · Rajavartiolaitos'],bt5:['foot/tf09/bt5.mp4','Finnish Border Guard patrol ship Turva (archive, 2019 · illustrative) · Rajavartiolaitos'],ru3:['foot/tf09/ru3.mp4','Russian marines, Baltic Fleet exercise (archive, 2019 · illustrative) · Russian MoD'],md1:['foot/tf09/md1.mp4','Moscow City business district (illustrative) · Drone Snap'],mc2:['foot/tf09/mc2.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],mc5:['foot/tf09/mc5.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],md3:['foot/tf09/md3.mp4','Moscow City business district (illustrative) · Drone Snap'],md2:['foot/tf09/md2.mp4','Moscow City business district (illustrative) · Drone Snap'],bt2:['foot/tf09/bt2.mp4','Finnish Border Guard patrol ship Turva (archive, 2019 · illustrative) · Rajavartiolaitos'],bt3:['foot/tf09/bt3.mp4','Finnish Border Guard patrol ship Turva (archive, 2019 · illustrative) · Rajavartiolaitos'],bt4:['foot/tf09/bt4.mp4','Finnish Border Guard patrol ship Turva (archive, 2019 · illustrative) · Rajavartiolaitos'],rz4:['foot/tf09/rz4.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],rz1:['foot/tf09/rz1.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],rz3:['foot/tf09/rz3.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],rz5:['foot/tf09/rz5.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],rz7:['foot/tf09/rz7.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],fx5:['foot/tf09/fx5.mp4','Foreign Affairs Council chaired by Kaja Kallas, Brussels, 14 Dec 2026 · Council of the EU'],bs2:['foot/tf09/bs2.mp4','Danish Navy patrol in the Baltic Sea (archive, 2024 · illustrative) · Danish Defence'],bh1:['foot/tf09/bh1.mp4','Finnish coast guard patrol, Gulf of Finland (archive, 2019 · illustrative) · Rajavartiolaitos'],kc2:['foot/tf09/kc2.mp4','The Kremlin\'s Spasskaya tower (illustrative)'],kc3:['foot/tf09/kc3.mp4','The Kremlin\'s Spasskaya tower (illustrative)'],fx6:['foot/tf09/fx6.mp4','Foreign Affairs Council chaired by Kaja Kallas, Brussels, 14 Dec 2026 · Council of the EU'],rx1:['foot/tf09/rx1.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],mx2:['foot/tf09/mx2.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],by1:['foot/tf09/by1.mp4','Finnish Border Guard at sea (2025 · illustrative) · Rajavartiolaitos'],bx6:['foot/tf09/bx6.mp4','Finnish Navy in the Baltic, winter exercise (archive, 2024) · Finnish Defence Forces'],oi1:['foot/tf09/oi1.mp4','MOL Danube refinery, Százhalombatta, Hungary (archive, 2011) · MOL Group'],mv5:['foot/tf09/mv5.mp4','Péter Magyar with Ursula von der Leyen, Brussels, 29 Apr 2026 · EU Audiovisual Service'],oi5:['foot/tf09/oi5.mp4','MOL Danube refinery, Százhalombatta, Hungary (archive, 2011) · MOL Group'],ob1:['foot/tf09/ob1.mp4','Viktor Orbán at an EU summit, Brussels (archive, 2024) · EU Audiovisual Service'],mv6:['foot/tf09/mv6.mp4','Péter Magyar with Ursula von der Leyen, Brussels, 29 Apr 2026 · EU Audiovisual Service'],fx4:['foot/tf09/fx4.mp4','Foreign Affairs Council chaired by Kaja Kallas, Brussels, 14 Dec 2026 · Council of the EU'],mj2:['foot/tf09/mj2.mp4','Péter Magyar at his first EU summit as prime minister, 18 Jun 2026 · EU Audiovisual Service'],ob2:['foot/tf09/ob2.mp4','Viktor Orbán at an EU summit, Brussels (archive, 2024) · EU Audiovisual Service'],mv3:['foot/tf09/mv3.mp4','Péter Magyar with Ursula von der Leyen, Brussels, 29 Apr 2026 · EU Audiovisual Service'],or1:['foot/tf09/or1.mp4','Viktor Orbán at an EU summit, Brussels (archive, Mar 2026) · EU Audiovisual Service'],or2:['foot/tf09/or2.mp4','Viktor Orbán at an EU summit, Brussels (archive, Mar 2026) · EU Audiovisual Service'],mv1:['foot/tf09/mv1.mp4','Péter Magyar with Ursula von der Leyen, Brussels, 29 Apr 2026 · EU Audiovisual Service'],mv4:['foot/tf09/mv4.mp4','Péter Magyar with Ursula von der Leyen, Brussels, 29 Apr 2026 · EU Audiovisual Service'],mv7:['foot/tf09/mv7.mp4','Péter Magyar with Ursula von der Leyen, Brussels, 29 Apr 2026 · EU Audiovisual Service'],mv2:['foot/tf09/mv2.mp4','Péter Magyar with Ursula von der Leyen, Brussels, 29 Apr 2026 · EU Audiovisual Service'],oi2:['foot/tf09/oi2.mp4','MOL Danube refinery, Százhalombatta, Hungary (archive, 2011) · MOL Group'],mj1:['foot/tf09/mj1.mp4','Péter Magyar at his first EU summit as prime minister, 18 Jun 2026 · EU Audiovisual Service'],oi4:['foot/tf09/oi4.mp4','MOL Danube refinery, Százhalombatta, Hungary (archive, 2011) · MOL Group'],fx1:['foot/tf09/fx1.mp4','Foreign Affairs Council chaired by Kaja Kallas, Brussels, 14 Dec 2026 · Council of the EU'],fx3:['foot/tf09/fx3.mp4','Foreign Affairs Council chaired by Kaja Kallas, Brussels, 14 Dec 2026 · Council of the EU'],fx2:['foot/tf09/fx2.mp4','Foreign Affairs Council chaired by Kaja Kallas, Brussels, 14 Dec 2026 · Council of the EU'],ex6:['foot/tf09/ex6.mp4','Berlaymont, European Commission, Brussels, Dec 2026 · EU Audiovisual Service'],ex1:['foot/tf09/ex1.mp4','Berlaymont, European Commission, Brussels, Dec 2026 · EU Audiovisual Service'],mc3:['foot/tf09/mc3.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],mc4:['foot/tf09/mc4.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],mc6:['foot/tf09/mc6.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],kc5:['foot/tf09/kc5.mp4','The Kremlin\'s Spasskaya tower (illustrative)'],kc1:['foot/tf09/kc1.mp4','The Kremlin\'s Spasskaya tower (illustrative)'],mf2:['foot/tf09/mf2.mp4','Russian Finance Ministry, Ilyinka street, Moscow (archive, 2022 · illustrative)'],zb1:['foot/tf09/zb1.mp4','Ukrainian artillery crews (Dec 2026) · 26th Separate Artillery Brigade'],my8:['foot/tf09/my8.mp4','Moscow City business district (illustrative) · Drone Snap'],my5:['foot/tf09/my5.mp4','Moscow City business district (illustrative) · Drone Snap'],mf3:['foot/tf09/mf3.mp4','Russian Finance Ministry, Ilyinka street, Moscow (archive, 2022 · illustrative)'],mf5:['foot/tf09/mf5.mp4','Russian Finance Ministry, Ilyinka street, Moscow (archive, 2022 · illustrative)'],mx8:['foot/tf09/mx8.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],md4:['foot/tf09/md4.mp4','Moscow City business district (illustrative) · Drone Snap'],md7:['foot/tf09/md7.mp4','Moscow City business district (illustrative) · Drone Snap'],mx7:['foot/tf09/mx7.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],zb6:['foot/tf09/zb6.mp4','Ukrainian artillery crews (Dec 2026) · 26th Separate Artillery Brigade'],ol2:['foot/tf09/ol2.mp4','Primorsk oil port, Leningrad region (archive, 2018 · illustrative) · Transneft'],oj1:['foot/tf09/oj1.mp4','Tankers at Primorsk oil port (archive, 2020 · illustrative) · Transneft'],oj2:['foot/tf09/oj2.mp4','Tankers at Primorsk oil port (archive, 2020 · illustrative) · Transneft'],md6:['foot/tf09/md6.mp4','Moscow City business district (illustrative) · Drone Snap'],md5:['foot/tf09/md5.mp4','Moscow City business district (illustrative) · Drone Snap'],zb4:['foot/tf09/zb4.mp4','Ukrainian artillery crews (Dec 2026) · 26th Separate Artillery Brigade'],mc7:['foot/tf09/mc7.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],my2:['foot/tf09/my2.mp4','Moscow City business district (illustrative) · Drone Snap'],mx4:['foot/tf09/mx4.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],ol5:['foot/tf09/ol5.mp4','Primorsk oil port, Leningrad region (archive, 2018 · illustrative) · Transneft'],my3:['foot/tf09/my3.mp4','Moscow City business district (illustrative) · Drone Snap'],mx5:['foot/tf09/mx5.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],my1:['foot/tf09/my1.mp4','Moscow City business district (illustrative) · Drone Snap'],mx3:['foot/tf09/mx3.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],zb5:['foot/tf09/zb5.mp4','Ukrainian artillery crews (Dec 2026) · 26th Separate Artillery Brigade'],my6:['foot/tf09/my6.mp4','Moscow City business district (illustrative) · Drone Snap'],my4:['foot/tf09/my4.mp4','Moscow City business district (illustrative) · Drone Snap'],mx6:['foot/tf09/mx6.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],zb2:['foot/tf09/zb2.mp4','Ukrainian artillery crews (Dec 2026) · 26th Separate Artillery Brigade'],my7:['foot/tf09/my7.mp4','Moscow City business district (illustrative) · Drone Snap'],mx1:['foot/tf09/mx1.mp4','Moscow City business district (archive · illustrative) · VideoFlyRu'],pu2:['foot/tf09/pu2.mp4','Putin addresses the G20 by video link, Dec 2026 · Kremlin'],pu3:['foot/tf09/pu3.mp4','Putin addresses the G20 by video link, Dec 2026 · Kremlin'],rx4:['foot/tf09/rx4.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],rx2:['foot/tf09/rx2.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],rx5:['foot/tf09/rx5.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],rx6:['foot/tf09/rx6.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],rx3:['foot/tf09/rx3.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],zb3:['foot/tf09/zb3.mp4','Ukrainian artillery crews (Dec 2026) · 26th Separate Artillery Brigade'],pr4:['foot/tf09/pr4.mp4','Russian prisoners returned in the exchange, Belarus, 16 Dec 2026 · Russian MoD'],pr2:['foot/tf09/pr2.mp4','Russian prisoners returned in the exchange, Belarus, 16 Dec 2026 · Russian MoD'],pr3:['foot/tf09/pr3.mp4','Russian prisoners returned in the exchange, Belarus, 16 Dec 2026 · Russian MoD'],pr1:['foot/tf09/pr1.mp4','Russian prisoners returned in the exchange, Belarus, 16 Dec 2026 · Russian MoD'],rx8:['foot/tf09/rx8.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],nu4:['foot/tf09/nu4.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],rx7:['foot/tf09/rx7.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],tp3:['foot/tf09/tp3.mp4','Trump\'s G20 closing news conference, Miami, 15 Dec 2026 · The White House'],nu2:['foot/tf09/nu2.mp4','Zelensky and Rutte at NATO headquarters, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],rx9:['foot/tf09/rx9.mp4','Russian troops, Zapad-2021 exercise (archive · illustrative) · Russian MoD'],sn4:['foot/tf09/sn4.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],sm1:['foot/tf09/sm1.mp4','EU–Ukraine signing ceremony, Brussels, 17 Dec 2026 · EU Audiovisual Service (via EU Debates)'],by7:['foot/tf09/by7.mp4','Finnish Border Guard at sea (2025 · illustrative) · Rajavartiolaitos'],bx7:['foot/tf09/bx7.mp4','Finnish Navy in the Baltic, winter exercise (archive, 2024) · Finnish Defence Forces'],bs1:['foot/tf09/bs1.mp4','Danish Navy patrol in the Baltic Sea (archive, 2024 · illustrative) · Danish Defence'],bh3:['foot/tf09/bh3.mp4','Finnish coast guard patrol, Gulf of Finland (archive, 2019 · illustrative) · Rajavartiolaitos'],bn4:['foot/tf09/bn4.mp4','Finnish Navy in the Baltic, winter exercise (archive, 2024) · Finnish Defence Forces'],bx1:['foot/tf09/bx1.mp4','Finnish Navy in the Baltic, winter exercise (archive, 2024) · Finnish Defence Forces'],by5:['foot/tf09/by5.mp4','Finnish Border Guard at sea (2025 · illustrative) · Rajavartiolaitos'],bx2:['foot/tf09/bx2.mp4','Finnish Navy in the Baltic, winter exercise (archive, 2024) · Finnish Defence Forces'],bg2:['foot/tf09/bg2.mp4','Finnish Border Guard at sea (2025 · illustrative) · Rajavartiolaitos'],bn1:['foot/tf09/bn1.mp4','Finnish Navy in the Baltic, winter exercise (archive, 2024) · Finnish Defence Forces'],bn2:['foot/tf09/bn2.mp4','Finnish Navy in the Baltic, winter exercise (archive, 2024) · Finnish Defence Forces'],bn3:['foot/tf09/bn3.mp4','Finnish Navy in the Baltic, winter exercise (archive, 2024) · Finnish Defence Forces'],by6:['foot/tf09/by6.mp4','Finnish Border Guard at sea (2025 · illustrative) · Rajavartiolaitos'],bx3:['foot/tf09/bx3.mp4','Finnish Navy in the Baltic, winter exercise (archive, 2024) · Finnish Defence Forces']});
B('Europe locked Russia\'s sanctions until 2029,','ec2',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('until 2029 and','ec1',0.1,(t,l,s)=>{dim(.08);});
B('and Putin just lost his veto card.','kc4',0.1,(t,l,s)=>{dim(.08);});
S('On the fifteenth of December, at a golf resort outside Miami,',[-30,42,2.7,2.9],(t,l,s)=>{us(t,s.t0,{flag:'flag_us'});pin9(P9.mia,'DORAL, MIAMI · G20',t,s.t0+.5,YL,{dy:-56});ua(t,s.t0+1.0,{fa:.4});ru(t,s.t0+1.0,{fa:.25});pin9(P9.kyv,'KYIV',t,s.t0+1.6,'#ffffff',{dy:-50});bottomTag('15 DEC 2026 · G20 CLOSING NEWS CONFERENCE',t,s.t0+1.2);},{sx:[[0,'whoosh_long',-20]]});
B('Donald Trump closed the G20 summit with two sentences','tp1',0.1,(t,l,s)=>{dim(.08);});
B('two sentences that','tp2',0.1,(t,l,s)=>{dim(.08);});
B('world in minutes','tp4',0.1,(t,l,s)=>{dim(.08);});
B('I believe that Putin wants to make a deal.','ca1',0.1,(t,l,s)=>{dim(.08);});
B('Volodymyr Zelensky wasn\'t in the room.','hl2',0.1,(t,l,s)=>{dim(.08);});
B('He hadn\'t been invited,','hl3',0.1,(t,l,s)=>{dim(.08);});
B('more than a','hl8',0.1,(t,l,s)=>{dim(.08);});
B('the g20 were','hl5',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s foreign minister, Sergei Lavrov, was there.','lv2',0.1,(t,l,s)=>{dim(.08);});
B('lavrov was there','lv4',0.1,(t,l,s)=>{dim(.08);});
B('And Vladimir Putin spoke to the summit by video link.','pu1',0.1,(t,l,s)=>{dim(.08);});
S('Hours before Trump said those words, Russian ballistic missiles hit Kyiv.',[30.52,50.45,7.0,7.4],(t,l,s)=>{ua(t,s.t0,{fa:.3});pin9(P9.kyv,'KYIV',t,s.t0+.3,'#ffffff',{dy:-60});{const p=pr([30.5,50.52]);boom(p[0],p[1],t,s.t0+.8);}ping([30.5,50.52],t,s.t0+.9,RUC,60);bottomTag('15 DEC 2026 · AT LEAST 7 KILLED (KYIV CITY AUTHORITIES)',t,s.t0+1.2);});
S('Forty-eight hours later, Zelensky was in Brussels.',[-35,44,2.7,2.9],(t,l,s)=>{us(t,s.t0,{fa:.25});eu(t,s.t0+.2,{fa:.4});pin9(P9.mia,'MIAMI',t,s.t0+.2,'#ffffff',{dy:-50});mover('flagw_plane',[P9.mia,[-40,40],[-15,48],P9.bru],t,s.t0+.6,2.4,YL,{L:70});pin9(P9.bru,'BRUSSELS',t,s.t0+2.6,YL,{dy:-56});bottomTag('15 DEC → 17 DEC · 48 HOURS',t,s.t0+1.2);});
B('He left with almost three billion euros,','sg1',0.1,(t,l,s)=>{dim(.08);});
B('a new defence-industry pact,','sm2',0.1,(t,l,s)=>{dim(.08);});
B('and the green light for the last two chapters','zw5',0.1,(t,l,s)=>{dim(.08);});
B('ukraine\'s road into','zw3',0.1,(t,l,s)=>{dim(.08);});
B('That afternoon, he was welcomed at NATO headquarters.','nt1',0.1,(t,l,s)=>{dim(.08);});
B('And on that same day, the European Union did something','eu3',0.1,(t,l,s)=>{dim(.08);});
B('union did something','eu5',0.1,(t,l,s)=>{dim(.08);});
B('almost five years','eu4',0.1,(t,l,s)=>{dim(.08);});
S('It took its economic sanctions on Russia, rules that for years had to be renewed every six months,',[26,52,4.2,4.4],(t,l,s)=>{eu(t,s.t0,{fa:.45});ru(t,s.t0+.6,{fa:.4});bigLbl('LOCKED UNTIL DEC 2029',[25,62],t,s.t0+2.6,{size:96});bottomTag('WAS: EVERY 6 MONTHS · NOW: 36 MONTHS',t,s.t0+1.4);});
B('december 2029 the eu\'s foreign','ex2',0.1,(t,l,s)=>{dim(.08);});
B('The EU\'s foreign policy chief, Kaja Kallas, put it in two lines.','fc1',0.1,(t,l,s)=>{dim(.08);});
B('kallas put it','fc5',0.1,(t,l,s)=>{dim(.08);});
B('This package will hurt Moscow.','cb1',0.1,(t,l,s)=>{dim(.08);});
B('So two questions hang over Europe tonight.','ec3',0.1,(t,l,s)=>{dim(.08);});
B('over europe tonight','ec4',0.1,(t,l,s)=>{dim(.08);});
B('Question one:','mf1',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('in and can','mf4',0.1,(t,l,s)=>{dim(.08);});
B('And question two:','kr1',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('with Washington moving closer to Moscow,','hl4',0.1,(t,l,s)=>{dim(.08);});
B('can europe hold','hl6',0.1,(t,l,s)=>{dim(.08);});
B('own for the','hl7',0.1,(t,l,s)=>{dim(.08);});
B('To answer both, let\'s start with the forty-eight hours','za1',0.1,(t,l,s)=>{dim(.08);});
B('with the forty','za2',0.1,(t,l,s)=>{dim(.08);});
B('and brussels thursday','za3',0.1,(t,l,s)=>{dim(.08);});
B('Thursday, the seventeenth of December.','ex5',0.1,(t,l,s)=>{dim(.08);tag('1 · 48 HOURS: MIAMI TO BRUSSELS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('at the european','nt4',0.1,(t,l,s)=>{dim(.08);});
B('Reporters asked him what he wanted for 2027.','zw1',0.1,(t,l,s)=>{dim(.08);});
B('He gave a one-word answer.','cc1',0.1,(t,l,s)=>{dim(.08);sub2('"Peace."','',t,s.t0+2.6);});
B('Then he went inside to talk about money and weapons.','ar1',0.1,(t,l,s)=>{dim(.08);});
B('talk about money','ar4',0.1,(t,l,s)=>{dim(.08);});
B('Waiting for him were the two most powerful people','zw6',0.1,(t,l,s)=>{dim(.08);});
B('in the eu\'s','zw2',0.1,(t,l,s)=>{dim(.08);});
B('Ursula von der Leyen, the President of the European Commission,','ar5',0.1,(t,l,s)=>{dim(.08);});
B('commission and antnio','ar3',0.1,(t,l,s)=>{dim(.08);});
B('the president of','ar6',0.1,(t,l,s)=>{dim(.08);});
B('Von der Leyen did not keep him waiting for the headline.','sm3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('VON DER LEYEN ON X · 17 DEC 2026',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('Dear Volodymyr, we are with you.','sm4',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('VON DER LEYEN ON X · 17 DEC 2026',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('today we are','sm5',0.1,(t,l,s)=>{dim(.08);});
B('euros to keep','sm7',0.1,(t,l,s)=>{dim(.08);});
B('running in times','sm6',0.1,(t,l,s)=>{dim(.08);});
B('The money is two point nine billion euros','eu1',0.1,(t,l,s)=>{dim(.08);});
B('from the eu\'s','eu2',0.1,(t,l,s)=>{dim(.08);});
B('It is not a gift for nothing.','nu10',0.1,(t,l,s)=>{dim(.08);});
B('because kyiv completed','sg2',0.1,(t,l,s)=>{dim(.08);});
B('demands on the','sn2',0.1,(t,l,s)=>{dim(.08);});
S('The pact matters even more in the long run.',[20,50,4.5,4.7],(t,l,s)=>{eu(t,s.t0,{fa:.35});ua(t,s.t0+.3,{flag:'flag_ua'});neon([P9.bru,[15,51],P9.kyv],t,s.t0+.8,1.4,YL,{w:6});neon([P9.kyv,[15,49.5],P9.bru],t,s.t0+2.0,1.4,NB,{w:6});bigLbl('BUILD WEAPONS TOGETHER',[17,56.5],t,s.t0+2.6,{size:84});bottomTag('EU–UKRAINE DEFENCE INDUSTRIAL PARTNERSHIP · 17 DEC 2026',t,s.t0+1.2);});
B('together especially systems that stop','ex7',0.1,(t,l,s)=>{dim(.08);});
B('stop drones and','pm8',0.1,(t,l,s)=>{dim(.08);});
B('Reports say at least one billion euros','dm5',0.1,(t,l,s)=>{dim(.08);});
B('eu\'s ninety billion','sn3',0.1,(t,l,s)=>{dim(.08);});
B('will go into','sn1',0.1,(t,l,s)=>{dim(.08);});
B('In plain terms, Europe is no longer just buying weapons for Ukraine.','dr1',0.1,(t,l,s)=>{dim(.08);});
B('longer just buying','dr4',0.1,(t,l,s)=>{dim(.08);});
B('It is plugging Ukraine\'s arms industry into its own.','nu8',0.1,(t,l,s)=>{dim(.08);});
B('into its own','sg4',0.1,(t,l,s)=>{dim(.08);});
B('Then came the political prize.','ct1',0.1,(t,l,s)=>{dim(.08);});
S('That same morning, all twenty-seven EU member states agreed to open the last two negotiating clusters',[21,50,4.5,4.7],(t,l,s)=>{eu(t,s.t0,{fa:.45});ua(t,s.t0+.6,{flag:'flag_ua'});hu(t,s.t0+1.6,{fa:.6});pin9(P9.bud,'HUNGARY LIFTED VETO',t,s.t0+1.8,YL,{dy:-56});bigLbl('6 / 6 CLUSTERS OPEN',[31,56],t,s.t0+2.6,{size:90});bottomTag('CLUSTERS 4 & 5 OPENED · 18 DEC 2026',t,s.t0+1.2);});
B('hungary had lifted its veto','nt6',0.1,(t,l,s)=>{dim(.08);});
B('the formal opening','nu5',0.1,(t,l,s)=>{dim(.08);});
B('the eighteenth of','pm3',0.1,(t,l,s)=>{dim(.08);});
B('six clusters are','nt9',0.1,(t,l,s)=>{dim(.08);});
B('Zelensky wrote that Ukraine had applied,','ct3',0.1,(t,l,s)=>{dim(.08);});
B('received candidate status','ct4',0.1,(t,l,s)=>{dim(.08);});
B('negotiations and opened','ct2',0.1,(t,l,s)=>{dim(.08);});
B('and that it','ct5',0.1,(t,l,s)=>{dim(.08);});
B('words extraordinarily quickly','nt5',0.1,(t,l,s)=>{dim(.08);});
B('To be clear, opening a cluster is not the same as joining.','pm2',0.1,(t,l,s)=>{dim(.08);});
B('not the same','sg3',0.1,(t,l,s)=>{dim(.08);});
B('still has years','sn6',0.1,(t,l,s)=>{dim(.08);});
B('But a door that Hungary held shut for two years is now open.','ex3',0.1,(t,l,s)=>{dim(.08);});
B('years is now','nt8',0.1,(t,l,s)=>{dim(.08);});
S('From there, Zelensky drove a few kilometres across Brussels to NATO headquarters.',[4.4,50.85,7.0,7.3],(t,l,s)=>{liftId(BE_,t,s.t0,NB,{h:6,fa:.45,lw:3});pin9(P9.bru,'BRUSSELS',t,s.t0+.3,YL,{dy:-56});icon3('flag_nato',[4.45,51.25],110,t,s.t0+1.0,{});bigLbl('EU COUNCIL → NATO HQ',[4.4,50.0],t,s.t0+1.4,{size:84});bottomTag('17 DEC 2026 · RUTTE MEETS ZELENSKY',t,s.t0+1.2);});
B('The meeting with Secretary General Mark Rutte was held behind closed doors.','nt2',0.1,(t,l,s)=>{dim(.08);});
B('was held behind','nt7',0.1,(t,l,s)=>{dim(.08);});
B('Afterwards, Rutte wrote that more than ten billion dollars','nt10',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('RUTTE: $10BN+ VIA PURL · ~€70BN FROM ALLIES IN 2026',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('dollars in key','nt11',0.1,(t,l,s)=>{dim(.08);});
B('ukraine through purl','nt3',0.1,(t,l,s)=>{dim(.08);});
B('european allies pay','sg5',0.1,(t,l,s)=>{dim(.08);});
B('and that allies','sn5',0.1,(t,l,s)=>{dim(.08);});
B('euros in military','pm5',0.1,(t,l,s)=>{dim(.08);});
B('Zelensky said they discussed air defence and more Patriot missiles.','pm1',0.1,(t,l,s)=>{dim(.08);});
B('and more patriot','pm4',0.1,(t,l,s)=>{dim(.08);});
S('Now compare that with Miami.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_rz',t,s,'Zelensky and Rutte at NATO headquarters, 17 Dec 2026 · Office of the President of Ukraine');});
S('In Miami, the American president said Zelensky was the obstacle to peace and should hold elections.',[-30,42,2.7,2.9],(t,l,s)=>{us(t,s.t0,{flag:'flag_us'});eu(t,s.t0+.3,{fa:.4});ua(t,s.t0+.3,{flag:'flag_ua'});pin9(P9.mia,'"OBSTACLE TO PEACE"',t,s.t0+.6,RUC,{dy:-56});if(t>s.t0+3.6)pin9(P9.bru,'MONEY · PACT · PATH',t,s.t0+3.6,YL,{dy:-56});bottomTag('MIAMI vs BRUSSELS · ONE WEEK',t,s.t0+1.2);});
B('in an interview with france\'s','nu6',0.1,(t,l,s)=>{dim(.08);});
B('tv and said','nu3',0.1,(t,l,s)=>{dim(.08);});
B('was taking russia\'s','pm7',0.1,(t,l,s)=>{dim(.08);});
B('In Brussels, the same man was handed money,','sg6',0.1,(t,l,s)=>{dim(.08);});
B('money a weapons','ex4',0.1,(t,l,s)=>{dim(.08);});
B('a path into','nu9',0.1,(t,l,s)=>{dim(.08);});
B('Not everything was settled.','nu7',0.1,(t,l,s)=>{dim(.08);});
B('bigger loan forty','ar2',0.1,(t,l,s)=>{dim(.08);});
B('for 2027 still','nu1',0.1,(t,l,s)=>{dim(.08);});
B('to wait for','sn7',0.1,(t,l,s)=>{dim(.08);});
B('But the message from Brussels was hard to miss.','zw4',0.1,(t,l,s)=>{dim(.08);});
B('And the biggest part of that message wasn\'t the money at all.','kr2',0.1,(t,l,s)=>{dim(.08);});
B('wasn\'t the money','kr3',0.1,(t,l,s)=>{dim(.08);});
B('It was the EU\'s twenty-second sanctions package against Russia.','fc2',0.1,(t,l,s)=>{dim(.08);tag('2 · INSIDE THE PACKAGE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('second sanctions package','fc3',0.1,(t,l,s)=>{dim(.08);});
B('The Commission proposed it in November.','fc4',0.1,(t,l,s)=>{dim(.08);});
B('ministers agreed it','ru5',0.1,(t,l,s)=>{dim(.08);});
B('It was formally adopted three days later,','bh4',0.1,(t,l,s)=>{dim(.08);});
B('the seventeenth less','bt5',0.1,(t,l,s)=>{dim(.08);});
B('from the table','ru3',0.1,(t,l,s)=>{dim(.08);});
B('Here is what is inside.','md1',0.1,(t,l,s)=>{dim(.08);});
B('Sanctions on one hundred and sixty-three more people and companies.','mc2',0.1,(t,l,s)=>{dim(.08);chip('163 LISTINGS',0,330,t,s.t0+0.4,C.amber);});
B('people and companies','mc5',0.1,(t,l,s)=>{dim(.08);});
B('A ban on transactions with sixty-three more Russian banks','md3',0.1,(t,l,s)=>{dim(.08);chip('63 BANKS',0,330,t,s.t0+0.4,C.amber);});
B('russian banks and','md2',0.1,(t,l,s)=>{dim(.08);});
S('For the first time, a country-wide crypto restriction,',[60,50,4.3,4.5],(t,l,s)=>{liftId(KG_,t,s.t0,YL,{h:8,fa:.55,lw:3});ru(t,s.t0+.3,{fa:.3});pin9(P9.bis,'KYRGYZSTAN',t,s.t0+.6,YL,{dy:-56});neon([P9.bis,[60,52],P9.mos],t,s.t0+1.2,1.6,RUC,{w:5,dash:[14,9]});bottomTag('FIRST COUNTRY-WIDE CRYPTO ANTI-CIRCUMVENTION TOOL',t,s.t0+1.4);});
S('Seventy-four more ships added to the list of Russia\'s shadow fleet:',[19,58,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.3});[FI_,EE_,DK_,'752','428','440','616','276'].forEach((c,i)=>liftId(c,t,s.t0+.2+i*.08,NB,{h:4,fa:.35,lw:2}));pin9(P9.pri,'PRIMORSK',t,s.t0+.6,RUC,{dy:-56});pin9(P9.ust,'UST-LUGA',t,s.t0+.8,RUC,{dy:56});mover('flagw_cargo_ship',SHADOW,t,s.t0+1.2,4.2,RUC,{L:70});bigLbl('+74 TANKERS',[16,61.5],t,s.t0+1.6,{size:96});bottomTag('GULF OF FINLAND → DANISH STRAITS · ALONG NATO\'S COAST',t,s.t0+2.2);});
B('Many of them sail through the Baltic Sea,','bt2',0.1,(t,l,s)=>{dim(.08);});
B('finland estonia and','bt3',0.1,(t,l,s)=>{dim(.08);});
B('right along nato\'s','bt4',0.1,(t,l,s)=>{dim(.08);});
B('A visa ban.','rz4',0.1,(t,l,s)=>{dim(.08);chip('VISA BAN',0,330,t,s.t0+0.4,C.amber);});
B('From the seventeenth of December, EU countries will refuse short-stay visas','rz1',0.1,(t,l,s)=>{dim(.08);});
B('refuse short stay','rz3',0.1,(t,l,s)=>{dim(.08);});
B('serving or have','rz5',0.1,(t,l,s)=>{dim(.08);});
B('forces in the','rz7',0.1,(t,l,s)=>{dim(.08);});
B('Russian athletes will be barred from competing under their national symbols','fx5',0.1,(t,l,s)=>{dim(.08);});
B('under their national','bs2',0.1,(t,l,s)=>{dim(.08);});
B('events inside the','bh1',0.1,(t,l,s)=>{dim(.08);});
B('The Kremlin\'s spokesman, Dmitry Peskov, called that discrimination.','kc2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('PESKOV: "DISCRIMINATION"',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('called that discrimination','kc3',0.1,(t,l,s)=>{dim(.08);});
S('And the EU\'s measures against Belarus are being aligned with those against Russia.',[28,54,4.8,5.0],(t,l,s)=>{eu(t,s.t0,{fa:.3});ru(t,s.t0+.2,{fa:.45});by(t,s.t0+.6,{flag:'flag_by',fa:.6});bottomTag('BELARUS = RUSSIA RULES',t,s.t0+1.2);});
B('But the line that matters most is a single number.','fx6',0.1,(t,l,s)=>{dim(.08);});
B('Thirty-six months.','rx1',0.1,(t,l,s)=>{dim(.08);chip('36 MONTHS',0,330,t,s.t0+0.4,C.amber);});
S('The EU\'s economic sanctions on Russia now run until the end of December 2029.',[30,55,3.9,4.1],(t,l,s)=>{eu(t,s.t0,{fa:.45});ru(t,s.t0+.3,{fa:.45});bigLbl('31 DEC 2029',[30,60],t,s.t0+.9,{size:120});bottomTag('ECONOMIC SANCTIONS · 36 MONTHS · REVIEW EVERY 12 MONTHS',t,s.t0+1.5);});
B('To understand why that one number is such a big deal,','mx2',0.1,(t,l,s)=>{dim(.08);});
B('a big deal','by1',0.1,(t,l,s)=>{dim(.08);});
B('these sanctions used','bx6',0.1,(t,l,s)=>{dim(.08);});
B('Since Russia\'s full-scale invasion in February 2022,','oi1',0.1,(t,l,s)=>{dim(.08);tag('3 · THE VETO CARD',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('2022 the eu\'s','mv5',0.1,(t,l,s)=>{dim(.08);});
B('have had an','oi5',0.1,(t,l,s)=>{dim(.08);});
B('months all twenty','ob1',0.1,(t,l,s)=>{dim(.08);});
B('unanimously to roll','mv6',0.1,(t,l,s)=>{dim(.08);});
B('That meant every six months, one government could threaten to let everything lapse.','fx4',0.1,(t,l,s)=>{dim(.08);});
B('could threaten to','mj2',0.1,(t,l,s)=>{dim(.08);});
B('And for years, one government did exactly that.','ob2',0.1,(t,l,s)=>{dim(.08);});
B('government did exactly','mv3',0.1,(t,l,s)=>{dim(.08);});
S('Viktor Orbán\'s Hungary used sanctions deadlines as leverage again and again.',[19.5,47.2,6.0,6.3],(t,l,s)=>{hu(t,s.t0,{flag:'flag_hu'});pin9(P9.bud,'BUDAPEST',t,s.t0+.4,'#ffffff',{dy:-56});bigLbl('VETO',[19.5,48.6],t,s.t0+1.2,{size:120});bottomTag('EVERY 6 MONTHS · A NEW DEADLINE',t,s.t0+1.4);});
B('It used one deadline to force the removal of several Russians','or1',0.1,(t,l,s)=>{dim(.08);});
B('of several russians','or2',0.1,(t,l,s)=>{dim(.08);});
S('In February this year, it blocked the twentieth sanctions package,',[33,51,4.0,4.3],(t,l,s)=>{hu(t,s.t0,{flag:'flag_hu'});ru(t,s.t0+.2,{fa:.3});ua(t,s.t0+.2,{fa:.3});neon(DRUZ,t,s.t0+.7,2.0,YL,{w:7});pin9(DRUZ[6],'HUNGARY',t,s.t0+2.6,YL,{dy:-56});bottomTag('FEB 2026 · DRUZHBA OIL DISPUTE · 20TH PACKAGE + €90BN LOAN BLOCKED',t,s.t0+1.4);});
B('oil deliveries through the druzhba','mv1',0.1,(t,l,s)=>{dim(.08);});
S('Then, on the twelfth of April 2026, Hungarians voted Orbán out after sixteen years in power.',[19.5,47.2,6.0,6.3],(t,l,s)=>{hu(t,s.t0,{flag:'flag_hu'});pin9(P9.bud,'12 APR 2026',t,s.t0+.4,YL,{dy:-56});bigLbl('ORBÁN OUT',[19.5,48.6],t,s.t0+1.0,{size:110});if(t>s.t0+3.2)bottomTag('NEW PM: PÉTER MAGYAR · SWORN IN 9 MAY 2026',t,s.t0+3.2);});
B('The new prime minister, Péter Magyar, took office in May.','mv4',0.1,(t,l,s)=>{dim(.08);});
B('took office in','mv7',0.1,(t,l,s)=>{dim(.08);});
B('Hungary and Slovakia lifted their vetoes,','mv2',0.1,(t,l,s)=>{dim(.08);});
B('and the blocked','oi2',0.1,(t,l,s)=>{dim(.08);});
S('From there, Europe moved step by step.',[14,50,4.2,4.4],(t,l,s)=>{eu(t,s.t0,{fa:.4});bars9([['JUN: 12 MO',12,GR],['SEP: 36 MO',36,NB],['DEC: 36 MO',36,YL]],t,s.t0+.6,W/2-440,H-260,{bw:220,hmax:420});bottomTag('2026 · STEP BY STEP',t,s.t0+.8);});
B('In June, EU leaders agreed, for the first time since the invasion,','mj1',0.1,(t,l,s)=>{dim(.08);});
B('since the invasion','oi4',0.1,(t,l,s)=>{dim(.08);});
B('for twelve months','fx1',0.1,(t,l,s)=>{dim(.08);});
B('In September, they extended the sanctions on more than three thousand people','fx3',0.1,(t,l,s)=>{dim(.08);});
B('on more than','fx2',0.1,(t,l,s)=>{dim(.08);});
B('companies including putin','ex6',0.1,(t,l,s)=>{dim(.08);});
B('lavrov for three','ex1',0.1,(t,l,s)=>{dim(.08);});
B('The price of that deal was removing two well-known businessmen,','mc3',0.1,(t,l,s)=>{dim(.08);});
B('known businessmen alisher','mc4',0.1,(t,l,s)=>{dim(.08);});
B('mikhail fridman from','mc6',0.1,(t,l,s)=>{dim(.08);});
B('And now, in December, the economic sanctions themselves are locked in for three years.','fc1',0.1,(t,l,s)=>{dim(.08);});
B('themselves are locked','fc5',0.1,(t,l,s)=>{dim(.08);});
B('So the six-monthly cliff edge,','ec1',0.1,(t,l,s)=>{dim(.08);});
B('when one capital','ec3',0.1,(t,l,s)=>{dim(.08);});
B('system hostage is','ec4',0.1,(t,l,s)=>{dim(.08);});
B('The next real deadline isn\'t until the end of 2029.','eu5',0.1,(t,l,s)=>{dim(.08);});
B('the end of','eu4',0.1,(t,l,s)=>{dim(.08);});
S('It isn\'t unbreakable.',[23.3,42.7,6.0,6.3],(t,l,s)=>{eu(t,s.t0,{fa:.25});liftId(BG_,t,s.t0+.3,YL,{h:8,fa:.6,lw:3,flag:'flag_bg'});by(t,s.t0+1.4,{fa:.4});neon([[27.5,53.5],[26,48],P9.sof],t,s.t0+1.8,1.4,'#ff7a3c',{w:5,dash:[14,9]});bottomTag('12-MONTH REVIEW · BULGARIA\'S BELARUS EXEMPTION',t,s.t0+1.2);});
B('bulgaria won an exemption to','ex2',0.1,(t,l,s)=>{dim(.08);});
B('mining equipment from','ec2',0.1,(t,l,s)=>{dim(.08);});
B('But the veto card that Moscow\'s friends in Europe used to play twice a year','or2',0.1,(t,l,s)=>{dim(.08);});
B('europe used to','or1',0.1,(t,l,s)=>{dim(.08);});
B('been taken off','mv3',0.1,(t,l,s)=>{dim(.08);});
B('So that brings us back to our first question.','kc5',0.1,(t,l,s)=>{dim(.08);});
B('does any of','kc1',0.1,(t,l,s)=>{dim(.08);});
B('Look at Russia\'s own numbers.','mf2',0.1,(t,l,s)=>{dim(.08);tag('4 · DOES IT HURT?',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('On the eleventh of December, Russia\'s Finance Ministry published its preliminary figures',[60,60,3.6,3.8],(t,l,s)=>{ru(t,s.t0,{flag:'flag_ru'});bigLbl('DEFICIT ≈ $57BN',[60,66],t,s.t0+.8,{size:110});if(t>s.t0+2.4)bigLbl('JAN–NOV 2026 > WHOLE-YEAR PLAN',[60,58],t,s.t0+2.4,{size:70});bottomTag('RUSSIAN FINANCE MINISTRY · 11 DEC 2026',t,s.t0+1.2);});
B('the federal budget deficit reached','zb1',0.1,(t,l,s)=>{dim(.08);});
B('billion dollars that','my8',0.1,(t,l,s)=>{dim(.08);});
B('more than moscow','my5',0.1,(t,l,s)=>{dim(.08);});
B('Government spending was up almost thirteen percent.','mf3',0.1,(t,l,s)=>{dim(.08);});
B('percent oil and','mf5',0.1,(t,l,s)=>{dim(.08);});
B('were down just','mx8',0.1,(t,l,s)=>{dim(.08);});
B('To fill the gap, the Kremlin has been raising taxes','md4',0.1,(t,l,s)=>{dim(.08);});
B('taxes on businesses','md7',0.1,(t,l,s)=>{dim(.08);});
B('But here is the honest part.','mx7',0.1,(t,l,s)=>{dim(.08);});
S('In November alone, Russia\'s oil and gas revenue actually jumped',[50,48,3.7,3.9],(t,l,s)=>{ru(t,s.t0,{fa:.35});liftId(IR_,t,s.t0+.4,YL,{h:6,fa:.5,lw:3,flag:'flag_ir'});ping([53,32],t,s.t0+.8,RUC,60);bigLbl('NOV: +45%',[60,60],t,s.t0+1.2,{size:110});bottomTag('IRAN WAR PUSHED OIL PRICES UP',t,s.t0+1.6);});
B('oil prices up sanctions work','zb6',0.1,(t,l,s)=>{dim(.08);});
B('Sanctions work slowly.','ol2',0.1,(t,l,s)=>{dim(.08);});
B('A sudden oil shock can rescue Moscow for months at a time.','oj1',0.1,(t,l,s)=>{dim(.08);});
B('moscow for months','oj2',0.1,(t,l,s)=>{dim(.08);});
B('That is exactly why the three-year lock matters.','md6',0.1,(t,l,s)=>{dim(.08);});
B('matters sanctions that','md5',0.1,(t,l,s)=>{dim(.08);});
B('six months are','zb4',0.1,(t,l,s)=>{dim(.08);});
B('Sanctions that run until 2029 are something they have to plan around.','mc7',0.1,(t,l,s)=>{dim(.08);});
B('2029 are something','my2',0.1,(t,l,s)=>{dim(.08);});
B('have to plan','mx4',0.1,(t,l,s)=>{dim(.08);});
B('Banks, insurers and shipping firms don\'t take risks on Russia','ol5',0.1,(t,l,s)=>{dim(.08);});
B('don\'t take risks','my3',0.1,(t,l,s)=>{dim(.08);});
B('the rules aren\'t','mx5',0.1,(t,l,s)=>{dim(.08);});
S('And Ukraine is adding its own pressure.',[45,55,3.6,3.9],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua'});ru(t,s.t0+.2,{fa:.3});pin9(P9.prm,'PERM · 14 DEC',t,s.t0+.6,RUC,{dy:-56});neon([[36,50.5],[46,55],P9.prm],t,s.t0+.6,1.6,YL,{w:5,dash:[14,9]});pin9(P9.rya,'RYAZAN · 17 DEC',t,s.t0+2.0,RUC,{dy:56});neon([[36,50.5],P9.rya],t,s.t0+2.0,1.0,YL,{w:5,dash:[14,9]});bottomTag('REFINERY STRIKES (UKRAINIAN GENERAL STAFF CLAIMS)',t,s.t0+1.4);});
B('the border on the fourteenth','my1',0.1,(t,l,s)=>{dim(.08);});
B('the night of','mx3',0.1,(t,l,s)=>{dim(.08);});
B('package came into','zb5',0.1,(t,l,s)=>{dim(.08);});
B('general staff said','my6',0.1,(t,l,s)=>{dim(.08);});
B('ryazan oil refinery','my4',0.1,(t,l,s)=>{dim(.08);});
B('and halted its','mx6',0.1,(t,l,s)=>{dim(.08);});
B('So, yes, the pressure is real.','zb2',0.1,(t,l,s)=>{dim(.08);});
B('But it is slow, and Moscow has a counter-move.','my7',0.1,(t,l,s)=>{dim(.08);});
B('moscow has a','mx1',0.1,(t,l,s)=>{dim(.08);});
B('While Europe was tightening the screws, Putin was talking to Washington.','pu2',0.1,(t,l,s)=>{dim(.08);tag('5 · PUTIN\'S COUNTER-MOVE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('putin was talking','pu3',0.1,(t,l,s)=>{dim(.08);});
S('On the eleventh of December, Trump and Putin held their seventh phone call of the year.',[-20,50,2.7,2.9],(t,l,s)=>{us(t,s.t0,{flag:'flag_us'});ru(t,s.t0+.2,{flag:'flag_ru'});neon([P9.was,[-20,58],P9.mos],t,s.t0+.7,1.6,YL,{w:5,dash:[12,8]});icon3('flagw_phone',[-15,58],90,t,s.t0+1.4,{});bottomTag('11 DEC 2026 · CALL NO. 7 THIS YEAR',t,s.t0+1.2);});
B('The Kremlin said it was Putin\'s idea,','rx4',0.1,(t,l,s)=>{dim(.08);});
B('that trump backed','rx2',0.1,(t,l,s)=>{dim(.08);});
S('A few days later, Russia\'s Defence Ministry announced three forty-eight-hour ceasefires:',[34,48.5,5.4,5.7],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua'});ru(t,s.t0+.2,{fa:.3});neon([[37.9,49.6],[37.8,48.6],[37.6,47.6],[36.0,47.4],[34.5,47.3],[33.0,46.7]],t,s.t0+.6,1.6,RUC,{w:7});bars9([['24–26 DEC',48,GR],['31 DEC–2 JAN',48,NB],['6–8 JAN',48,YL]],t,s.t0+1.2,W/2-440,H-250,{bw:220,hmax:200});bottomTag('3 × 48 HOURS · RUSSIAN DEFENCE MINISTRY',t,s.t0+1.0);});
B('from the thirty-first of December to the second of January','rx5',0.1,(t,l,s)=>{dim(.08);});
B('january for new','rx6',0.1,(t,l,s)=>{dim(.08);});
B('eighth of january','rx3',0.1,(t,l,s)=>{dim(.08);});
B('Moscow added a warning:','zb3',0.1,(t,l,s)=>{dim(.08);});
B('fighting russia will','pr4',0.1,(t,l,s)=>{dim(.08);});
S('Then came the prisoner swap.',[30.5,51.8,6.6,7.0],(t,l,s)=>{by(t,s.t0,{fa:.35});ua(t,s.t0+.1,{fa:.35});ru(t,s.t0+.1,{fa:.25});pin9([30.9,51.9],'BELARUS–UKRAINE BORDER',t,s.t0+.5,YL,{dy:-56});bigLbl('1,002 ↔ 1,002',[30.5,52.9],t,s.t0+1.0,{size:110});bottomTag('15–16 DEC 2026 · BIGGEST SWAP OF THE WAR',t,s.t0+1.4);});
B('each the biggest swap of','pr2',0.1,(t,l,s)=>{dim(.08);});
B('swap of the','pr3',0.1,(t,l,s)=>{dim(.08);});
B('American envoys Steve Witkoff and Jared Kushner were there to watch.','pr1',0.1,(t,l,s)=>{dim(.08);});
B('kushner were there','rx8',0.1,(t,l,s)=>{dim(.08);});
S('For the families of those prisoners, this is real and good news.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_pw',t,s,'Ukrainian prisoners home after the exchange, 15 Dec 2026 · Office of the President of Ukraine');});
B('Even NATO\'s Rutte said he welcomed the planned ceasefires.','nu4',0.1,(t,l,s)=>{dim(.08);});
B('welcomed the planned','rx7',0.1,(t,l,s)=>{dim(.08);});
B('But look at the timing.','tp3',0.1,(t,l,s)=>{dim(.08);});
B('In the same week, Moscow offered Washington ceasefires and prisoners,','nu2',0.1,(t,l,s)=>{dim(.08);});
B('ceasefires and prisoners','rx9',0.1,(t,l,s)=>{dim(.08);});
B('trump told the','tp2',0.1,(t,l,s)=>{dim(.08);});
B('deal and zelensky','tp4',0.1,(t,l,s)=>{dim(.08);});
B('Russia was showing America that it is the reasonable side,','hl5',0.1,(t,l,s)=>{dim(.08);});
B('side while europe','hl3',0.1,(t,l,s)=>{dim(.08);});
S('That is the wedge Moscow wants:',[-20,50,2.8,3.0],(t,l,s)=>{us(t,s.t0,{flag:'flag_us'});eu(t,s.t0+.3,{fa:.45});ua(t,s.t0+.6,{flag:'flag_ua'});ru(t,s.t0+.3,{fa:.3});neon([P9.mos,[10,60],[-30,50]],t,s.t0+1.0,1.4,RUC,{w:8});bottomTag('WASHINGTON · EUROPE · UKRAINE IN THE MIDDLE',t,s.t0+1.2);});
B('And that is why Brussels locked the sanctions in.','kr1',0.1,(t,l,s)=>{dim(.08);});
B('It means they no longer depend on the mood in any single capital,','ex3',0.1,(t,l,s)=>{dim(.08);});
B('in any single','ex5',0.1,(t,l,s)=>{dim(.08);});
B('or anywhere else','ex7',0.1,(t,l,s)=>{dim(.08);});
B('If you want to know whether those ceasefires actually hold, subscribe to Terrafile,','zb5',0.1,(t,l,s)=>{dim(.08);});
B('hold subscribe to','zb1',0.1,(t,l,s)=>{dim(.08);});
B('we\'ll be following','zb6',0.1,(t,l,s)=>{dim(.08);});
B('Now, it would not be honest to stop here.','kc1',0.1,(t,l,s)=>{dim(.08);tag('6 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('here there is','kc3',0.1,(t,l,s)=>{dim(.08);});
B('it deserves a','kc5',0.1,(t,l,s)=>{dim(.08);});
B('Moscow\'s view is simple.','kr3',0.1,(t,l,s)=>{dim(.08);});
B('western sanctions illegal','kr2',0.1,(t,l,s)=>{dim(.08);});
B('adapted to them','md1',0.1,(t,l,s)=>{dim(.08);});
B('Its economy has not collapsed.','mc3',0.1,(t,l,s)=>{dim(.08);});
B('peskov has called','mc5',0.1,(t,l,s)=>{dim(.08);});
B('hybrid war against','mc4',0.1,(t,l,s)=>{dim(.08);});
B('Some critics in Europe aren\'t celebrating either.','fc3',0.1,(t,l,s)=>{dim(.08);});
B('kyiv independent wrote','fc4',0.1,(t,l,s)=>{dim(.08);});
B('the noose it','fc2',0.1,(t,l,s)=>{dim(.08);});
B('to find new','pr2',0.1,(t,l,s)=>{dim(.08);});
B('New packages need unanimity, and each one comes with exemptions,','eu2',0.1,(t,l,s)=>{dim(.08);});
B('one comes with','eu1',0.1,(t,l,s)=>{dim(.08);});
B('When Usmanov and Fridman were removed from the list in September,','md7',0.1,(t,l,s)=>{dim(.08);});
B('the list in','md2',0.1,(t,l,s)=>{dim(.08);});
B('an ally of','md3',0.1,(t,l,s)=>{dim(.08);});
B('alexei navalny called','md5',0.1,(t,l,s)=>{dim(.08);});
B('geopolitical victory for','md4',0.1,(t,l,s)=>{dim(.08);});
B('And Trump\'s supporters would point out','hl6',0.1,(t,l,s)=>{dim(.08);});
B('results of this','hl8',0.1,(t,l,s)=>{dim(.08);});
B('prisoner swap of','hl4',0.1,(t,l,s)=>{dim(.08);});
B('led talks not','hl7',0.1,(t,l,s)=>{dim(.08);});
B('In their view, pressure on Kyiv to negotiate','pr3',0.1,(t,l,s)=>{dim(.08);});
B('is the fastest','tp1',0.1,(t,l,s)=>{dim(.08);});
B('Those are serious arguments.','my7',0.1,(t,l,s)=>{dim(.08);});
B('they don\'t change','mx1',0.1,(t,l,s)=>{dim(.08);});
B('for the first time, Europe\'s main economic pressure on Russia','mc2',0.1,(t,l,s)=>{dim(.08);});
B('pressure on russia','my3',0.1,(t,l,s)=>{dim(.08);});
B('one government every','mx5',0.1,(t,l,s)=>{dim(.08);});
B('So let\'s go back to our two questions.','sn4',0.1,(t,l,s)=>{dim(.08);tag('7 · THE ANSWERS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Question one: what did Europe lock in, and can it hurt Putin?','sm1',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('and can it','mf1',0.1,(t,l,s)=>{dim(.08);});
B('its whole economic','mf4',0.1,(t,l,s)=>{dim(.08);});
B('of 2029 and','mf5',0.1,(t,l,s)=>{dim(.08);});
B('on top banks','mf2',0.1,(t,l,s)=>{dim(.08);});
B('seventy four shadow','mf3',0.1,(t,l,s)=>{dim(.08);});
B('visa ban on','sm2',0.1,(t,l,s)=>{dim(.08);});
B('It hurts, but slowly.','nu8',0.1,(t,l,s)=>{dim(.08);});
B('deficit is already','md6',0.1,(t,l,s)=>{dim(.08);});
B('whole year but','sg4',0.1,(t,l,s)=>{dim(.08);});
B('can still buy','my2',0.1,(t,l,s)=>{dim(.08);});
B('Question two: can Europe hold this line without Washington?','zw6',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('this line without','zw5',0.1,(t,l,s)=>{dim(.08);});
B('The biggest weakness, the six-monthly veto, is gone.','mv7',0.1,(t,l,s)=>{dim(.08);});
B('veto is gone','mv5',0.1,(t,l,s)=>{dim(.08);});
B('it most now','mv6',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine has a defence pact, fresh money, and every accession cluster open.','sm5',0.1,(t,l,s)=>{dim(.08);});
B('and every accession','sm4',0.1,(t,l,s)=>{dim(.08);});
B('But the review clause remains,','eu3',0.1,(t,l,s)=>{dim(.08);});
B('new package still','nu6',0.1,(t,l,s)=>{dim(.08);});
B('seven votes and','nu3',0.1,(t,l,s)=>{dim(.08);});
B('euro loan for','nu4',0.1,(t,l,s)=>{dim(.08);});
B('still waiting for','ex4',0.1,(t,l,s)=>{dim(.08);});
B('So which way does this go from here?','by7',0.1,(t,l,s)=>{dim(.08);tag('8 · THREE SIGNALS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('are possibilities not','bx7',0.1,(t,l,s)=>{dim(.08);});
B('here are three','bs1',0.1,(t,l,s)=>{dim(.08);});
S('First, January.',[21,50,4.5,4.7],(t,l,s)=>{eu(t,s.t0,{fa:.4});ua(t,s.t0+.2,{flag:'flag_ua'});pin9(P9.bru,'JANUARY',t,s.t0+.5,YL,{dy:-56});bigLbl('€45BN FOR 2027?',[24,56.5],t,s.t0+.9,{size:96});bottomTag('SIGNAL 1',t,s.t0+.6);});
B('if it moves fast europe','bh3',0.1,(t,l,s)=>{dim(.08);});
B('about carrying ukraine','bn4',0.1,(t,l,s)=>{dim(.08);});
B('with or without','bx1',0.1,(t,l,s)=>{dim(.08);});
S('Second, the holiday ceasefires.',[34,48.5,5.4,5.7],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua'});ru(t,s.t0+.2,{fa:.3});neon([[37.9,49.6],[37.8,48.6],[37.6,47.6],[36.0,47.4],[34.5,47.3],[33.0,46.7]],t,s.t0+.5,1.4,YL,{w:7});bigLbl('24 DEC → 8 JAN',[35,50.3],t,s.t0+1.0,{size:96});bottomTag('SIGNAL 2 · DO THEY HOLD?',t,s.t0+.6);});
B('of kyiv afterwards if the','by5',0.1,(t,l,s)=>{dim(.08);});
B('and trump blames','bx2',0.1,(t,l,s)=>{dim(.08);});
B('between america and','bg2',0.1,(t,l,s)=>{dim(.08);});
S('And third, the Baltic.',[19,58,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.3});[FI_,EE_,DK_,'752','428','440','616','276'].forEach((c,i)=>liftId(c,t,s.t0+.1+i*.06,NB,{h:4,fa:.35,lw:2}));mover('flagw_cargo_ship',SHADOW,t,s.t0+.6,4.0,RUC,{L:70});icon3('flag_nato',[24.5,58.2],80,t,s.t0+1.6,{});bottomTag('SIGNAL 3 · STOP THE TANKERS, OR JUST LIST THEM?',t,s.t0+.6);});
B('Watch whether European navies actually stop and inspect them','bn1',0.1,(t,l,s)=>{dim(.08);});
B('and inspect them','bn2',0.1,(t,l,s)=>{dim(.08);});
B('whether the list','bn3',0.1,(t,l,s)=>{dim(.08);});
B('That is where sanctions stop being a document','by6',0.1,(t,l,s)=>{dim(.08);});
B('and start being','bx3',0.1,(t,l,s)=>{dim(.08);});
S('In one week, the American president said Putin wants peace',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sg',t,s,'EU–Ukraine signing, Brussels, 17 Dec 2026 · Office of the President of Ukraine');});
B('And Europe answered by locking','sg2',0.1,(t,l,s)=>{dim(.08);});
B('russia\'s sanctions in','sg1',0.1,(t,l,s)=>{dim(.08);});
B('2029 so here','sg3',0.1,(t,l,s)=>{dim(.08);});
B('So here is my question for you.','kc4',0.1,(t,l,s)=>{dim(.08);});
B('Has Europe finally found a way to outlast Putin,','sg6',0.1,(t,l,s)=>{dim(.08);});
B('putin or will','sg5',0.1,(t,l,s)=>{dim(.08);});
B('moscow make these','tp3',0.1,(t,l,s)=>{dim(.08);});
B('meaningless tell me','mx4',0.1,(t,l,s)=>{dim(.08);});
B('And if you want the next deep dive the moment this story moves, subscribe to Terrafile.','mx7',0.1,(t,l,s)=>{dim(.08);});
B('story moves subscribe','kc2',0.1,(t,l,s)=>{dim(.08);});
