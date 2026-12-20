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
// ======================= TF10 MAPS — KHARKIV "BEAR TRAP" =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',GR='#9aa4b2',UAB='#3d8bff',RU_='643',UA_='804',KG_='417',AE_='784',DK_='208',US_='840';
Object.assign(P9,{khk:[36.231,49.993],vbk:[37.388,50.050],prk:[37.347,50.160],vov:[36.94,50.29],brd:[37.43,50.33],bsk:[74.59,42.87],mos:[37.62,55.75],abu:[54.37,24.45],kyv:[30.52,50.45],cph:[12.57,55.68],dbs:[37.8,48.3],ter:[35.9,47.6],hop:[36.25,50.28]});
function ru(t,t0,o={}){liftId(RU_,t,t0,o.col||RUC,{h:6,fa:o.fa??.3,lw:2,flag:o.flag});}
function ua(t,t0,o={}){liftId(UA_,t,t0,o.col||YL,{h:5,fa:o.fa??.35,lw:2,flag:o.flag});}
function ringKm(ll,km,t,t0,col,o={}){const a=pr(ll),b=pr([ll[0],ll[1]+km/111]);ring9(ll,Math.hypot(a[0]-b[0],a[1]-b[1]),t,t0,col,o);}
function bottomTag(s,t,t0){if(t>t0)tagLbl(s,W/2,H-150,YL,A(t,t0,.3));}
function bm(ll,t,t0){const p=pr(ll);boom(p[0],p[1],t,t0);}
const WEDGE=[[37.43,50.33],[37.40,50.27],[37.36,50.21],[37.33,50.18]];
const EASTG=[[37.43,50.33],[37.39,50.25],[37.35,50.17]];
const WESTG=[[36.94,50.29],[37.05,50.22],[37.20,50.17],[37.32,50.16]];
// ---- COLD OPEN ----
// ---- BEAR CORNER ----
// ---- ABU DHABI ----
// ---- NUMBERS ----
// ---- NOW ----

Object.assign(V,{pg1:['foot/tf10/pg1.mp4','Putin at the Joint Group of Forces command post, 16 Oct 2026 · Kremlin.ru'],tk1:['foot/tf10/tk1.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],pg2:['foot/tf10/pg2.mp4','Putin at the Joint Group of Forces command post, 16 Oct 2026 · Kremlin.ru'],pg3:['foot/tf10/pg3.mp4','Putin at the Joint Group of Forces command post, 16 Oct 2026 · Kremlin.ru'],pg4:['foot/tf10/pg4.mp4','Putin at the Joint Group of Forces command post, 16 Oct 2026 · Kremlin.ru'],pg7:['foot/tf10/pg7.mp4','Putin at the Joint Group of Forces command post, 16 Oct 2026 · Kremlin.ru'],gm1:['foot/tf10/gm1.mp4','Gerasimov reports to Putin, command post, 16 Oct 2026 · Kremlin.ru'],gm2:['foot/tf10/gm2.mp4','Gerasimov reports to Putin, command post, 16 Oct 2026 · Kremlin.ru'],ca1:['foot/tf10/ca1.mp4','Valery Gerasimov reports to Putin, command post, 16 Oct 2026 · Kremlin.ru'],pg5:['foot/tf10/pg5.mp4','Putin at the Joint Group of Forces command post, 16 Oct 2026 · Kremlin.ru'],pg12:['foot/tf10/pg12.mp4','Putin at the Joint Group of Forces command post, 16 Oct 2026 · Kremlin.ru'],pg6:['foot/tf10/pg6.mp4','Putin at the Joint Group of Forces command post, 16 Oct 2026 · Kremlin.ru'],pg8:['foot/tf10/pg8.mp4','Putin at the Joint Group of Forces command post, 16 Oct 2026 · Kremlin.ru'],pg10:['foot/tf10/pg10.mp4','Putin at the Joint Group of Forces command post, 16 Oct 2026 · Kremlin.ru'],cb1:['foot/tf10/cb1.mp4','Vladimir Putin at the command post, 16 Oct 2026 · Kremlin.ru'],tk2:['foot/tf10/tk2.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],tk3:['foot/tf10/tk3.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],wr1:['foot/tf10/wr1.mp4','Destroyed Russian equipment, Bear Trap, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],wr4:['foot/tf10/wr4.mp4','Destroyed Russian equipment, Bear Trap, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],gm3:['foot/tf10/gm3.mp4','Gerasimov reports to Putin, command post, 16 Oct 2026 · Kremlin.ru'],gm4:['foot/tf10/gm4.mp4','Gerasimov reports to Putin, command post, 16 Oct 2026 · Kremlin.ru'],tk4:['foot/tf10/tk4.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],tk13:['foot/tf10/tk13.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],tk5:['foot/tf10/tk5.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],tk11:['foot/tf10/tk11.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],mn1:['foot/tf10/mn1.mp4','Drone mining a road, Kharkiv region, 2026 · 475th Assault Regiment CODE 9.2'],mn4:['foot/tf10/mn4.mp4','Drone mining a road, Kharkiv region, 2026 · 475th Assault Regiment CODE 9.2'],sh1:['foot/tf10/sh1.mp4','"Stargate" evacuation drone, Nov 2026 · SkyFall via The Defender'],sh5:['foot/tf10/sh5.mp4','"Stargate" evacuation drone carrying a wounded soldier, Nov 2026 · SkyFall via The Defender'],ab1:['foot/tf10/ab1.mp4','Russian delegation at Abu Dhabi talks, 10–11 Nov 2026 · Russian Foreign Ministry'],bc1:['foot/tf10/bc1.mp4','Russian MoD "Bear Corner" map, 16 Oct 2026 · Russian MoD (claim)'],ab7:['foot/tf10/ab7.mp4','Russian delegation at Abu Dhabi talks, 10–11 Nov 2026 · Russian Foreign Ministry'],ab10:['foot/tf10/ab10.mp4','Russian delegation at Abu Dhabi talks, 10–11 Nov 2026 · Russian Foreign Ministry'],ds1:['foot/tf10/ds1.mp4','Drone strike on Russian vehicle, Bear Trap · 475th Assault Regiment CODE 9.2'],ds4:['foot/tf10/ds4.mp4','FPV strike on Russian truck, Bear Trap · 475th Assault Regiment CODE 9.2'],ds2:['foot/tf10/ds2.mp4','Drone strike on Russian vehicle, Bear Trap · 475th Assault Regiment CODE 9.2'],pb1:['foot/tf10/pb1.mp4','Putin\'s press conference in Bishkek, 1 Sep 2026 · Kremlin.ru'],pb6:['foot/tf10/pb6.mp4','Putin\'s press conference in Bishkek, 1 Sep 2026 · Kremlin.ru'],pb2:['foot/tf10/pb2.mp4','Putin\'s press conference in Bishkek, 1 Sep 2026 · Kremlin.ru'],pb5:['foot/tf10/pb5.mp4','Putin\'s press conference in Bishkek, 1 Sep 2026 · Kremlin.ru'],pb4:['foot/tf10/pb4.mp4','Putin\'s press conference in Bishkek, 1 Sep 2026 · Kremlin.ru'],pb3:['foot/tf10/pb3.mp4','Putin\'s press conference in Bishkek, 1 Sep 2026 · Kremlin.ru'],pb7:['foot/tf10/pb7.mp4','Putin\'s press conference in Bishkek, 1 Sep 2026 · Kremlin.ru'],pb9:['foot/tf10/pb9.mp4','Putin\'s press conference in Bishkek, 1 Sep 2026 · Kremlin.ru'],pb8:['foot/tf10/pb8.mp4','Putin\'s press conference in Bishkek, 1 Sep 2026 · Kremlin.ru'],bc5:['foot/tf10/bc5.mp4','Russian MoD "Bear Corner" map, 16 Oct 2026 · Russian MoD (claim)'],ar1:['foot/tf10/ar1.mp4','Russian infiltration near Artilne, Jul–Aug 2026 · Ukrainian Border Guard (DPSU)'],rq4:['foot/tf10/rq4.mp4','Russian MoD video, Kharkiv direction, Sep 2026 · Russian MoD (claim)'],rm1:['foot/tf10/rm1.mp4','Russian MoD video, Kharkiv direction, Sep 2026 · Russian MoD (claim)'],rm5:['foot/tf10/rm5.mp4','Russian MoD video, Kharkiv direction, Sep 2026 · Russian MoD (claim)'],rm2:['foot/tf10/rm2.mp4','Russian MoD video, Kharkiv direction, Sep 2026 · Russian MoD (claim)'],rm4:['foot/tf10/rm4.mp4','Russian MoD video, Kharkiv direction, Sep 2026 · Russian MoD (claim)'],rm7:['foot/tf10/rm7.mp4','Russian MoD video, Kharkiv direction, Sep 2026 · Russian MoD (claim)'],rq1:['foot/tf10/rq1.mp4','Russian MoD video, Kharkiv direction, Sep 2026 · Russian MoD (claim)'],rq3:['foot/tf10/rq3.mp4','Russian MoD video, Kharkiv direction, Sep 2026 · Russian MoD (claim)'],rm3:['foot/tf10/rm3.mp4','Russian MoD video, Kharkiv direction, Sep 2026 · Russian MoD (claim)'],rm6:['foot/tf10/rm6.mp4','Russian MoD video, Kharkiv direction, Sep 2026 · Russian MoD (claim)'],ar4:['foot/tf10/ar4.mp4','Russian infiltration near Artilne, Jul–Aug 2026 · Ukrainian Border Guard (DPSU)'],rq2:['foot/tf10/rq2.mp4','Russian MoD video, Kharkiv direction, Sep 2026 · Russian MoD (claim)'],vb1:['foot/tf10/vb1.mp4','Vovchansk in ruins (archive), May 2026 · 57th Brigade via IA Khroniky'],bc2:['foot/tf10/bc2.mp4','Russian MoD "Bear Corner" map, 16 Oct 2026 · Russian MoD (claim)'],ar5:['foot/tf10/ar5.mp4','Russian infiltration near Artilne, Jul–Aug 2026 · Ukrainian Border Guard (DPSU)'],bc6:['foot/tf10/bc6.mp4','Russian MoD "Bear Corner" map, 16 Oct 2026 · Russian MoD (claim)'],ar3:['foot/tf10/ar3.mp4','Russian infiltration near Artilne, Jul–Aug 2026 · Ukrainian Border Guard (DPSU)'],vb2:['foot/tf10/vb2.mp4','Vovchansk in ruins (archive), May 2026 · 57th Brigade via IA Khroniky'],vk1:['foot/tf10/vk1.mp4','Velykyi Burluk area, Dec 2026 · Kharkiv Oblast police'],vb3:['foot/tf10/vb3.mp4','Vovchansk in ruins (archive), May 2026 · 57th Brigade via IA Khroniky'],vb7:['foot/tf10/vb7.mp4','Vovchansk in ruins (archive), May 2026 · 57th Brigade via IA Khroniky'],vb4:['foot/tf10/vb4.mp4','Vovchansk in ruins (archive), May 2026 · 57th Brigade via IA Khroniky'],vb8:['foot/tf10/vb8.mp4','Vovchansk in ruins (archive), May 2026 · 57th Brigade via IA Khroniky'],bc4:['foot/tf10/bc4.mp4','Russian MoD "Bear Corner" map, 16 Oct 2026 · Russian MoD (claim)'],bc3:['foot/tf10/bc3.mp4','Russian MoD "Bear Corner" map, 16 Oct 2026 · Russian MoD (claim)'],ar6:['foot/tf10/ar6.mp4','Russian infiltration near Artilne, Jul–Aug 2026 · Ukrainian Border Guard (DPSU)'],ar2:['foot/tf10/ar2.mp4','Russian infiltration near Artilne, Jul–Aug 2026 · Ukrainian Border Guard (DPSU)'],bt5:['foot/tf10/bt5.mp4','475th moving into the sector, Sep 2026 · 475th Assault Regiment CODE 9.2'],bt3:['foot/tf10/bt3.mp4','475th moving into the sector, Sep 2026 · 475th Assault Regiment CODE 9.2'],ri2:['foot/tf10/ri2.mp4','Russian assault groups hit, Kharkiv region, Nov 2026 · Ukrainian Border Guard (DPSU)'],bt1:['foot/tf10/bt1.mp4','475th moving into the sector, Sep 2026 · 475th Assault Regiment CODE 9.2'],fl3:['foot/tf10/fl3.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],rj3:['foot/tf10/rj3.mp4','Russian assault groups hit, Kharkiv region, Nov 2026 · Ukrainian Border Guard (DPSU)'],bt2:['foot/tf10/bt2.mp4','475th moving into the sector, Sep 2026 · 475th Assault Regiment CODE 9.2'],fl7:['foot/tf10/fl7.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],rj6:['foot/tf10/rj6.mp4','Russian assault groups hit, Kharkiv region, Nov 2026 · Ukrainian Border Guard (DPSU)'],bt6:['foot/tf10/bt6.mp4','475th moving into the sector, Sep 2026 · 475th Assault Regiment CODE 9.2'],ri1:['foot/tf10/ri1.mp4','Russian assault groups hit, Kharkiv region, Nov 2026 · Ukrainian Border Guard (DPSU)'],rj1:['foot/tf10/rj1.mp4','Russian assault groups hit, Kharkiv region, Nov 2026 · Ukrainian Border Guard (DPSU)'],fl1:['foot/tf10/fl1.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],fl5:['foot/tf10/fl5.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],fm1:['foot/tf10/fm1.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],fm4:['foot/tf10/fm4.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],fm2:['foot/tf10/fm2.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],fl2:['foot/tf10/fl2.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],fl4:['foot/tf10/fl4.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],fl6:['foot/tf10/fl6.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],bt4:['foot/tf10/bt4.mp4','475th moving into the sector, Sep 2026 · 475th Assault Regiment CODE 9.2'],bt9:['foot/tf10/bt9.mp4','475th moving into the sector, Sep 2026 · 475th Assault Regiment CODE 9.2'],bt8:['foot/tf10/bt8.mp4','475th moving into the sector, Sep 2026 · 475th Assault Regiment CODE 9.2'],ri3:['foot/tf10/ri3.mp4','Russian assault groups hit, Kharkiv region, Nov 2026 · Ukrainian Border Guard (DPSU)'],vb9:['foot/tf10/vb9.mp4','Vovchansk in ruins (archive), May 2026 · 57th Brigade via IA Khroniky'],fn1:['foot/tf10/fn1.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],fn2:['foot/tf10/fn2.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],mz1:['foot/tf10/mz1.mp4','Drone mine-laying (illustrative), Zaporizhzhia, Dec 2026 · 118th Brigade / Zaporizhzhia OVA'],sg2:['foot/tf10/sg2.mp4','"Stargate" evacuation drone, Kharkiv region, Nov 2026 · SkyFall via Ukrinform'],rj2:['foot/tf10/rj2.mp4','Russian assault groups hit, Kharkiv region, Nov 2026 · Ukrainian Border Guard (DPSU)'],rj8:['foot/tf10/rj8.mp4','Russian assault groups hit, Kharkiv region, Nov 2026 · Ukrainian Border Guard (DPSU)'],mz4:['foot/tf10/mz4.mp4','Drone mine-laying (illustrative), Zaporizhzhia, Dec 2026 · 118th Brigade / Zaporizhzhia OVA'],fn3:['foot/tf10/fn3.mp4','475th command post, Bear Trap, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],cc1:['foot/tf10/cc1.mp4','Lt. Col. Oleksandr Nastenko "Flint", 475th Assault Regiment · CODE 9.2 film, 20 Nov 2026'],tk6:['foot/tf10/tk6.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],tk7:['foot/tf10/tk7.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],tk8:['foot/tf10/tk8.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],tk10:['foot/tf10/tk10.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],tk9:['foot/tf10/tk9.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],tk14:['foot/tf10/tk14.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],tk12:['foot/tf10/tk12.mp4','Tank feint at Vilkhuvatka, Sep 2026 · 475th Assault Regiment CODE 9.2'],br5:['foot/tf10/br5.mp4','Bradley and tank attack on the flanks, Oct 2026 · 475th Assault Regiment CODE 9.2'],wr7:['foot/tf10/wr7.mp4','Destroyed Russian equipment, Bear Trap, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],br10:['foot/tf10/br10.mp4','Bradley and tank attack on the flanks, Oct 2026 · 475th Assault Regiment CODE 9.2'],mz7:['foot/tf10/mz7.mp4','Mine ambush on a road (archive, illustrative), 2023 · 36th Marine Brigade'],sg4:['foot/tf10/sg4.mp4','"Stargate" evacuation drone, Kharkiv region, Nov 2026 · SkyFall via Ukrinform'],mn8:['foot/tf10/mn8.mp4','Mined road, Kharkiv region, 2026 · 475th Assault Regiment CODE 9.2'],ic6:['foot/tf10/ic6.mp4','Ukrainian interceptor drones (illustrative), 2025–2026 · Army TV / Wild Hornets'],br2:['foot/tf10/br2.mp4','Bradley and tank attack on the flanks, Oct 2026 · 475th Assault Regiment CODE 9.2'],mz2:['foot/tf10/mz2.mp4','Drone mine-laying (illustrative), Zaporizhzhia, Dec 2026 · 118th Brigade / Zaporizhzhia OVA'],sg1:['foot/tf10/sg1.mp4','"Stargate" evacuation drone, Kharkiv region, Nov 2026 · SkyFall via Ukrinform'],fp1:['foot/tf10/fp1.mp4','Fire Point drones hit Russian reserves, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],fp5:['foot/tf10/fp5.mp4','Fire Point drones hit Russian reserves, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],fp2:['foot/tf10/fp2.mp4','Fire Point drones hit Russian reserves, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],fp7:['foot/tf10/fp7.mp4','Fire Point drones hit Russian reserves, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],fp4:['foot/tf10/fp4.mp4','Fire Point drones hit Russian reserves, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],fp3:['foot/tf10/fp3.mp4','Fire Point drones hit Russian reserves, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],fp6:['foot/tf10/fp6.mp4','Fire Point drones hit Russian reserves, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],ds6:['foot/tf10/ds6.mp4','Thermal drone strike, Bear Trap · 475th Assault Regiment CODE 9.2'],ds7:['foot/tf10/ds7.mp4','FPV chases pickup, Velykyi Burluk direction, Nov 2026 · Kharkiv Napriamok (monitoring)'],mn2:['foot/tf10/mn2.mp4','Drone mining a road, Kharkiv region, 2026 · 475th Assault Regiment CODE 9.2'],mn3:['foot/tf10/mn3.mp4','Drone mining a road, Kharkiv region, 2026 · 475th Assault Regiment CODE 9.2'],mn6:['foot/tf10/mn6.mp4','Mined road, Kharkiv region, 2026 · 475th Assault Regiment CODE 9.2'],mz5:['foot/tf10/mz5.mp4','Drone mine-laying (illustrative), Zaporizhzhia, Dec 2026 · 118th Brigade / Zaporizhzhia OVA'],mz3:['foot/tf10/mz3.mp4','Drone mine-laying (illustrative), Zaporizhzhia, Dec 2026 · 118th Brigade / Zaporizhzhia OVA'],ds3:['foot/tf10/ds3.mp4','FPV strike on Russian truck, Bear Trap · 475th Assault Regiment CODE 9.2'],ds5:['foot/tf10/ds5.mp4','Thermal drone strike, Bear Trap · 475th Assault Regiment CODE 9.2'],ds8:['foot/tf10/ds8.mp4','FPV chases pickup, Velykyi Burluk direction, Nov 2026 · Kharkiv Napriamok (monitoring)'],rp1:['foot/tf10/rp1.mp4','Tethered repeater drone (illustrative), 2026 · HIMERA'],rp5:['foot/tf10/rp5.mp4','Raising a radio mast (illustrative), Aug 2026 · VORON / 100th Brigade'],rp3:['foot/tf10/rp3.mp4','Tethered repeater drone (illustrative), 2026 · HIMERA'],ic1:['foot/tf10/ic1.mp4','Ukrainian interceptor drones (illustrative), 2025–2026 · Army TV / Wild Hornets'],ic3:['foot/tf10/ic3.mp4','Ukrainian interceptor drones (illustrative), 2025–2026 · Army TV / Wild Hornets'],vp1:['foot/tf10/vp1.mp4','"Vampire" bomber drone night strikes (illustrative) · Ukrainian Border Guard (DPSU)'],vp5:['foot/tf10/vp5.mp4','"Vampire" bomber drone night strikes (illustrative) · Ukrainian Border Guard (DPSU)'],sg3:['foot/tf10/sg3.mp4','"Stargate" evacuation drone, Kharkiv region, Nov 2026 · SkyFall via Ukrinform'],sg5:['foot/tf10/sg5.mp4','"Stargate" evacuation drone, Kharkiv region, Nov 2026 · SkyFall via Ukrinform'],sh2:['foot/tf10/sh2.mp4','"Stargate" evacuation drone, Nov 2026 · SkyFall via The Defender'],sh4:['foot/tf10/sh4.mp4','"Stargate" evacuation drone carrying a wounded soldier, Nov 2026 · SkyFall via The Defender'],ic5:['foot/tf10/ic5.mp4','Ukrainian interceptor drones (illustrative), 2025–2026 · Army TV / Wild Hornets'],br7:['foot/tf10/br7.mp4','Bradley and tank attack on the flanks, Oct 2026 · 475th Assault Regiment CODE 9.2'],br3:['foot/tf10/br3.mp4','Bradley and tank attack on the flanks, Oct 2026 · 475th Assault Regiment CODE 9.2'],sh3:['foot/tf10/sh3.mp4','"Stargate" evacuation drone, Nov 2026 · SkyFall via The Defender'],wr5:['foot/tf10/wr5.mp4','Destroyed Russian equipment, Bear Trap, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],br1:['foot/tf10/br1.mp4','Bradley and tank attack on the flanks, Oct 2026 · 475th Assault Regiment CODE 9.2'],br8:['foot/tf10/br8.mp4','Bradley and tank attack on the flanks, Oct 2026 · 475th Assault Regiment CODE 9.2'],br4:['foot/tf10/br4.mp4','Bradley and tank attack on the flanks, Oct 2026 · 475th Assault Regiment CODE 9.2'],br12:['foot/tf10/br12.mp4','Bradley and tank attack on the flanks, Oct 2026 · 475th Assault Regiment CODE 9.2'],vp6:['foot/tf10/vp6.mp4','"Vampire" bomber drone night strikes (illustrative) · Ukrainian Border Guard (DPSU)'],wr2:['foot/tf10/wr2.mp4','Destroyed Russian equipment, Bear Trap, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],br11:['foot/tf10/br11.mp4','Bradley and tank attack on the flanks, Oct 2026 · 475th Assault Regiment CODE 9.2'],br9:['foot/tf10/br9.mp4','Bradley and tank attack on the flanks, Oct 2026 · 475th Assault Regiment CODE 9.2'],br6:['foot/tf10/br6.mp4','Bradley and tank attack on the flanks, Oct 2026 · 475th Assault Regiment CODE 9.2'],vp3:['foot/tf10/vp3.mp4','"Vampire" bomber drone night strikes (illustrative) · Ukrainian Border Guard (DPSU)'],gm6:['foot/tf10/gm6.mp4','Gerasimov reports to Putin, command post, 16 Oct 2026 · Kremlin.ru'],gm5:['foot/tf10/gm5.mp4','Gerasimov reports to Putin, command post, 16 Oct 2026 · Kremlin.ru'],vp2:['foot/tf10/vp2.mp4','"Vampire" bomber drone night strikes (illustrative) · Ukrainian Border Guard (DPSU)'],pm1:['foot/tf10/pm1.mp4','Gerasimov shows Putin a front map, 9 Dec 2026 · Kremlin pool via WarGonzo'],pm8:['foot/tf10/pm8.mp4','Gerasimov shows Putin a front map, 9 Dec 2026 · Kremlin pool via WarGonzo'],lb1:['foot/tf10/lb1.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],vw4:['foot/tf10/vw4.mp4','Operation "Vivaldi", Sep 2026 · 3rd Army Corps'],vw1:['foot/tf10/vw1.mp4','Operation "Vivaldi", Sep 2026 · 3rd Army Corps'],lb2:['foot/tf10/lb2.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],lb14:['foot/tf10/lb14.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],lb7:['foot/tf10/lb7.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],wr8:['foot/tf10/wr8.mp4','Destroyed Russian equipment, Bear Trap, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],wr6:['foot/tf10/wr6.mp4','Destroyed Russian equipment, Bear Trap, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],wr3:['foot/tf10/wr3.mp4','Destroyed Russian equipment, Bear Trap, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],vx5:['foot/tf10/vx5.mp4','Operation "Whale" area, Dec 2026 · 82nd Air Assault Brigade'],lb15:['foot/tf10/lb15.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],lb16:['foot/tf10/lb16.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],lb6:['foot/tf10/lb6.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],vx2:['foot/tf10/vx2.mp4','Operation "Whale" area, Dec 2026 · 82nd Air Assault Brigade'],lb4:['foot/tf10/lb4.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],vw3:['foot/tf10/vw3.mp4','Operation "Vivaldi", Sep 2026 · 3rd Army Corps'],vx1:['foot/tf10/vx1.mp4','Operation "Whale" area, Dec 2026 · 82nd Air Assault Brigade'],vx4:['foot/tf10/vx4.mp4','Operation "Whale" area, Dec 2026 · 82nd Air Assault Brigade'],lb17:['foot/tf10/lb17.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],lb10:['foot/tf10/lb10.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],lb3:['foot/tf10/lb3.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],lb9:['foot/tf10/lb9.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],lb13:['foot/tf10/lb13.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],lb8:['foot/tf10/lb8.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],lb12:['foot/tf10/lb12.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],lb5:['foot/tf10/lb5.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],lb11:['foot/tf10/lb11.mp4','475th troops in liberated area, published 20 Nov 2026 · 475th Assault Regiment CODE 9.2'],vw6:['foot/tf10/vw6.mp4','Operation "Vivaldi", Sep 2026 · 3rd Army Corps'],vw5:['foot/tf10/vw5.mp4','Operation "Vivaldi", Sep 2026 · 3rd Army Corps'],ab3:['foot/tf10/ab3.mp4','Russian delegation at Abu Dhabi talks, 10–11 Nov 2026 · Russian Foreign Ministry'],ab6:['foot/tf10/ab6.mp4','Russian delegation at Abu Dhabi talks, 10–11 Nov 2026 · Russian Foreign Ministry'],ab8:['foot/tf10/ab8.mp4','Russian delegation at Abu Dhabi talks, 10–11 Nov 2026 · Russian Foreign Ministry'],ab5:['foot/tf10/ab5.mp4','Russian delegation at Abu Dhabi talks, 10–11 Nov 2026 · Russian Foreign Ministry'],ze1:['foot/tf10/ze1.mp4','Zelensky, press briefing in Copenhagen, 10 Nov 2026 · Office of the President of Ukraine'],cd1:['foot/tf10/cd1.mp4','Volodymyr Zelensky, press briefing in Copenhagen, 10 Nov 2026 · Office of the President of Ukraine'],ze8:['foot/tf10/ze8.mp4','Zelensky, press briefing in Copenhagen, 10 Nov 2026 · Office of the President of Ukraine'],tm1:['foot/tf10/tm1.mp4','Map from Putin\'s briefing vs reality, Tersyanka, Dec 2026 · 7th Air Assault Corps'],ts1:['foot/tf10/ts1.mp4','Ukrainian troops in Tersyanka, Dec 2026 · 7th Air Assault Corps'],ts2:['foot/tf10/ts2.mp4','Ukrainian troops in Tersyanka, Dec 2026 · 7th Air Assault Corps'],ts10:['foot/tf10/ts10.mp4','Ukrainian troops in Tersyanka, Dec 2026 · 7th Air Assault Corps'],ze2:['foot/tf10/ze2.mp4','Zelensky, press briefing in Copenhagen, 10 Nov 2026 · Office of the President of Ukraine'],ze9:['foot/tf10/ze9.mp4','Zelensky, press briefing in Copenhagen, 10 Nov 2026 · Office of the President of Ukraine'],ze6:['foot/tf10/ze6.mp4','Zelensky, press briefing in Copenhagen, 10 Nov 2026 · Office of the President of Ukraine'],ze3:['foot/tf10/ze3.mp4','Zelensky, press briefing in Copenhagen, 10 Nov 2026 · Office of the President of Ukraine'],ts3:['foot/tf10/ts3.mp4','Ukrainian troops in Tersyanka, Dec 2026 · 7th Air Assault Corps'],ts9:['foot/tf10/ts9.mp4','Ukrainian troops in Tersyanka, Dec 2026 · 7th Air Assault Corps'],tm2:['foot/tf10/tm2.mp4','Map from Putin\'s briefing vs reality, Tersyanka, Dec 2026 · 7th Air Assault Corps'],ab14:['foot/tf10/ab14.mp4','Vladimir Medinsky briefing in Abu Dhabi, 11 Nov 2026 · Russian Foreign Ministry'],ts7:['foot/tf10/ts7.mp4','Ukrainian troops in Tersyanka, Dec 2026 · 7th Air Assault Corps'],ab9:['foot/tf10/ab9.mp4','Russian delegation at Abu Dhabi talks, 10–11 Nov 2026 · Russian Foreign Ministry'],ab16:['foot/tf10/ab16.mp4','Vladimir Medinsky briefing in Abu Dhabi, 11 Nov 2026 · Russian Foreign Ministry'],ab15:['foot/tf10/ab15.mp4','Vladimir Medinsky briefing in Abu Dhabi, 11 Nov 2026 · Russian Foreign Ministry'],pm3:['foot/tf10/pm3.mp4','Gerasimov shows Putin a front map, 9 Dec 2026 · Kremlin pool via WarGonzo'],pm9:['foot/tf10/pm9.mp4','Gerasimov shows Putin a front map, 9 Dec 2026 · Kremlin pool via WarGonzo'],pm2:['foot/tf10/pm2.mp4','Gerasimov shows Putin a front map, 9 Dec 2026 · Kremlin pool via WarGonzo'],pm5:['foot/tf10/pm5.mp4','Gerasimov shows Putin a front map, 9 Dec 2026 · Kremlin pool via WarGonzo'],pm4:['foot/tf10/pm4.mp4','Gerasimov shows Putin a front map, 9 Dec 2026 · Kremlin pool via WarGonzo'],pm7:['foot/tf10/pm7.mp4','Gerasimov shows Putin a front map, 9 Dec 2026 · Kremlin pool via WarGonzo'],pm6:['foot/tf10/pm6.mp4','Gerasimov shows Putin a front map, 9 Dec 2026 · Kremlin pool via WarGonzo'],ab4:['foot/tf10/ab4.mp4','Russian delegation at Abu Dhabi talks, 10–11 Nov 2026 · Russian Foreign Ministry'],bp2:['foot/tf10/bp2.mp4','Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],ap5:['foot/tf10/ap5.mp4','Maj. Gen. Oleh Apostol, Air Assault Forces commander, Dec 2026 · Air Assault Forces'],bp3:['foot/tf10/bp3.mp4','Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],bp5:['foot/tf10/bp5.mp4','Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],bp6:['foot/tf10/bp6.mp4','Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],bo2:['foot/tf10/bo2.mp4','Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],bp4:['foot/tf10/bp4.mp4','Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],bo1:['foot/tf10/bo1.mp4','Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],ap6:['foot/tf10/ap6.mp4','Maj. Gen. Oleh Apostol, Air Assault Forces commander, Dec 2026 · Air Assault Forces'],bo3:['foot/tf10/bo3.mp4','Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],ap3:['foot/tf10/ap3.mp4','Maj. Gen. Oleh Apostol, Air Assault Forces commander, Dec 2026 · Air Assault Forces'],bp1:['foot/tf10/bp1.mp4','Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],ap2:['foot/tf10/ap2.mp4','Maj. Gen. Oleh Apostol, Air Assault Forces commander, Dec 2026 · Air Assault Forces'],ce1:['foot/tf10/ce1.mp4','Andrei Belousov, Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],ap4:['foot/tf10/ap4.mp4','Maj. Gen. Oleh Apostol, Air Assault Forces commander, Dec 2026 · Air Assault Forces'],ap1:['foot/tf10/ap1.mp4','Maj. Gen. Oleh Apostol, Air Assault Forces commander, Dec 2026 · Air Assault Forces'],bg1:['foot/tf10/bg1.mp4','79th Air Assault Brigade positions, Dec 2026 · 79th Air Assault Brigade'],bg2:['foot/tf10/bg2.mp4','79th Air Assault Brigade positions, Dec 2026 · 79th Air Assault Brigade'],bg5:['foot/tf10/bg5.mp4','79th Air Assault Brigade positions, Dec 2026 · 79th Air Assault Brigade'],bg8:['foot/tf10/bg8.mp4','79th Air Assault Brigade positions, Dec 2026 · 79th Air Assault Brigade'],bg6:['foot/tf10/bg6.mp4','79th Air Assault Brigade positions, Dec 2026 · 79th Air Assault Brigade'],bg3:['foot/tf10/bg3.mp4','79th Air Assault Brigade positions, Dec 2026 · 79th Air Assault Brigade'],bg4:['foot/tf10/bg4.mp4','79th Air Assault Brigade positions, Dec 2026 · 79th Air Assault Brigade'],bg7:['foot/tf10/bg7.mp4','79th Air Assault Brigade positions, Dec 2026 · 79th Air Assault Brigade'],bg9:['foot/tf10/bg9.mp4','79th Air Assault Brigade positions, Dec 2026 · 79th Air Assault Brigade'],ds9:['foot/tf10/ds9.mp4','FPV chases pickup, Velykyi Burluk direction, Nov 2026 · Kharkiv Napriamok (monitoring)'],wf2:['foot/tf10/wf2.mp4','Winter front, Kharkiv region, Dec 2026 · Ukrainian Border Guard (DPSU)'],wf4:['foot/tf10/wf4.mp4','Winter front, Kharkiv region, Dec 2026 · Ukrainian Border Guard (DPSU)'],wf5:['foot/tf10/wf5.mp4','Winter front, Kharkiv region, Dec 2026 · Ukrainian Border Guard (DPSU)'],wf1:['foot/tf10/wf1.mp4','Winter front, Kharkiv region, Dec 2026 · Ukrainian Border Guard (DPSU)'],wf7:['foot/tf10/wf7.mp4','Winter front, Kharkiv region, Dec 2026 · Ukrainian Border Guard (DPSU)'],wf8:['foot/tf10/wf8.mp4','Winter front, Kharkiv region, Dec 2026 · Ukrainian Border Guard (DPSU)'],wf9:['foot/tf10/wf9.mp4','Winter front, Kharkiv region, Dec 2026 · Ukrainian Border Guard (DPSU)'],nk5:['foot/tf10/nk5.mp4','North of Kharkiv, Dec 2026 · Ukrainian Border Guard (DPSU)'],nk3:['foot/tf10/nk3.mp4','North of Kharkiv, Dec 2026 · Ukrainian Border Guard (DPSU)'],nk1:['foot/tf10/nk1.mp4','North of Kharkiv, Dec 2026 · Ukrainian Border Guard (DPSU)'],nk2:['foot/tf10/nk2.mp4','North of Kharkiv, Dec 2026 · Ukrainian Border Guard (DPSU)'],nk7:['foot/tf10/nk7.mp4','North of Kharkiv, Dec 2026 · Ukrainian Border Guard (DPSU)'],nk6:['foot/tf10/nk6.mp4','North of Kharkiv, Dec 2026 · Ukrainian Border Guard (DPSU)'],fp8:['foot/tf10/fp8.mp4','Fire Point drones hit Russian reserves, Sep–Oct 2026 · 475th Assault Regiment CODE 9.2'],nk9:['foot/tf10/nk9.mp4','North of Kharkiv, Dec 2026 · Ukrainian Border Guard (DPSU)'],nk8:['foot/tf10/nk8.mp4','North of Kharkiv, Dec 2026 · Ukrainian Border Guard (DPSU)'],nk4:['foot/tf10/nk4.mp4','North of Kharkiv, Dec 2026 · Ukrainian Border Guard (DPSU)'],wf6:['foot/tf10/wf6.mp4','Winter front, Kharkiv region, Dec 2026 · Ukrainian Border Guard (DPSU)'],wf3:['foot/tf10/wf3.mp4','Winter front, Kharkiv region, Dec 2026 · Ukrainian Border Guard (DPSU)'],vk2:['foot/tf10/vk2.mp4','Velykyi Burluk area, Dec 2026 · Kharkiv Oblast police'],vk4:['foot/tf10/vk4.mp4','Velykyi Burluk area, Dec 2026 · Kharkiv Oblast police'],kh6:['foot/tf10/kh6.mp4','Russian strike aftermath, Kharkiv, 16 Dec 2026 · DSNS Kharkiv'],vk3:['foot/tf10/vk3.mp4','Velykyi Burluk area, Dec 2026 · Kharkiv Oblast police'],vk6:['foot/tf10/vk6.mp4','Velykyi Burluk area, Dec 2026 · Kharkiv Oblast police'],kh5:['foot/tf10/kh5.mp4','Russian strike aftermath, Kharkiv, 16 Dec 2026 · DSNS Kharkiv'],wg3:['foot/tf10/wg3.mp4','Winter front, Kharkiv region, Dec 2026 · DPSU via Gromada (monitoring)'],kh1:['foot/tf10/kh1.mp4','Russian strike aftermath, Kharkiv, 16 Dec 2026 · DSNS Kharkiv'],kh4:['foot/tf10/kh4.mp4','Russian strike aftermath, Kharkiv, 16 Dec 2026 · DSNS Kharkiv'],kh3:['foot/tf10/kh3.mp4','Russian strike aftermath, Kharkiv, 16 Dec 2026 · DSNS Kharkiv'],wg1:['foot/tf10/wg1.mp4','Winter front, Kharkiv region, Dec 2026 · DPSU via Gromada (monitoring)'],vk5:['foot/tf10/vk5.mp4','Velykyi Burluk area, Dec 2026 · Kharkiv Oblast police'],kh2:['foot/tf10/kh2.mp4','Russian strike aftermath, Kharkiv, 16 Dec 2026 · DSNS Kharkiv'],ab18:['foot/tf10/ab18.mp4','Vladimir Medinsky briefing in Abu Dhabi, 11 Nov 2026 · Russian Foreign Ministry'],ab17:['foot/tf10/ab17.mp4','Vladimir Medinsky briefing in Abu Dhabi, 11 Nov 2026 · Russian Foreign Ministry'],ab11:['foot/tf10/ab11.mp4','Russian delegation at Abu Dhabi talks, 10–11 Nov 2026 · Russian Foreign Ministry'],wg2:['foot/tf10/wg2.mp4','Winter front, Kharkiv region, Dec 2026 · DPSU via Gromada (monitoring)'],mn7:['foot/tf10/mn7.mp4','Mined road, Kharkiv region, 2026 · 475th Assault Regiment CODE 9.2'],mn5:['foot/tf10/mn5.mp4','Mined road, Kharkiv region, 2026 · 475th Assault Regiment CODE 9.2'],vb5:['foot/tf10/vb5.mp4','Vovchansk in ruins (archive), May 2026 · 57th Brigade via IA Khroniky'],vb6:['foot/tf10/vb6.mp4','Vovchansk in ruins (archive), May 2026 · 57th Brigade via IA Khroniky']});
B('Putin said two thousand Ukrainians were trapped','pg1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('but the trap was for Russia.','tk1',0.1,(t,l,s)=>{dim(.08);});
B('October sixteenth.','pg2',0.1,(t,l,s)=>{dim(.08);});
B('A command post somewhere in Russia.','pg3',0.1,(t,l,s)=>{dim(.08);});
B('Vladimir Putin walks in,','pg4',0.1,(t,l,s)=>{dim(.08);});
B('down in front','pg7',0.1,(t,l,s)=>{dim(.08);});
B('and listens to his top general.','gm1',0.1,(t,l,s)=>{dim(.08);});
B('Valery Gerasimov tells him the job is done.','gm2',0.1,(t,l,s)=>{dim(.08);});
B('The destruction of the two-thousand-strong','ca1',0.1,(t,l,s)=>{dim(.08);sub2('"The destruction of the 2,000-strong enemy group,','encircled in the north-east of the Kharkiv region, has been fully completed.',t,s.t0+0.3);sub2('"461 square kilometres of territory','and 28 settlements have come under our control."',t,s.t0+9.3);});
B('Putin listens.','pg5',0.1,(t,l,s)=>{dim(.08);});
B('and then he','pg12',0.1,(t,l,s)=>{dim(.08);});
B('In combat, encircling the enemy','pg6',0.1,(t,l,s)=>{dim(.08);});
B('sectors is nothing','pg8',0.1,(t,l,s)=>{dim(.08);});
B('But to surround a group of about two thousand people,','pg10',0.1,(t,l,s)=>{dim(.08);});
B('and moreover on a territory','cb1',0.1,(t,l,s)=>{dim(.08);sub2('"…and on a territory of 400 square kilometres,','460 square kilometres.',t,s.t0+0.3);sub2('"That is, after all,','no ordinary event."',t,s.t0+8.0);});
B('He was right about one thing.','tk2',0.1,(t,l,s)=>{dim(.08);});
B('It was an unusual event.','tk3',0.1,(t,l,s)=>{dim(.08);});
S('Because six days before that meeting,',[37.2,50.2,9.0,9.3],(t,l,s)=>{ua(t,s.t0,{fa:.25});ru(t,s.t0,{fa:.25});ringKm([37.15,50.15],12,t,s.t0+.3,RUC,{dash:[14,10]});bigLbl('KREMLIN: "UKRAINIANS TRAPPED"',[37.15,50.33],t,s.t0+.5,{size:62});ringKm(P9.prk,7,t,s.t0+3.2,NB);pin9(P9.prk,'PRYKOLOTNE',t,s.t0+3.4,'#ffffff',{dy:56});bottomTag('475th REGIMENT: OUR RING CLOSED 10 OCT · RUSSIA BRIEFED PUTIN 16 OCT',t,s.t0+4.0);});
B('And the men caught inside it were Russian.','wr1',0.1,(t,l,s)=>{dim(.08);});
B('Moscow didn\'t know.','wr4',0.1,(t,l,s)=>{dim(.08);});
B('Or it knew, and nobody dared to tell the man in the chair.','gm3',0.1,(t,l,s)=>{dim(.08);});
B('to tell the','gm4',0.1,(t,l,s)=>{dim(.08);});
B('In the next few minutes,','tk4',0.1,(t,l,s)=>{dim(.08);});
B('ukrainian regiment turned','tk13',0.1,(t,l,s)=>{dim(.08);});
B('bear corner into','tk5',0.1,(t,l,s)=>{dim(.08);});
B('with two tanks used as bait,','tk11',0.1,(t,l,s)=>{dim(.08);});
B('drones that laid mines thirty kilometres inside Russia,','mn1',0.1,(t,l,s)=>{dim(.08);});
B('kilometres inside russia','mn4',0.1,(t,l,s)=>{dim(.08);});
B('and a flying machine that pulled wounded soldiers out of the kill zone.','sh1',0.1,(t,l,s)=>{dim(.08);});
B('soldiers out of','sh5',0.1,(t,l,s)=>{dim(.08);});
B('And by the end, you\'ll know the bigger secret.','ab1',0.1,(t,l,s)=>{dim(.08);});
B('Why the same fake map that fooled Putin in October','bc1',0.1,(t,l,s)=>{dim(.08);});
B('was carried into peace talks in Abu Dhabi in November.','ab7',0.1,(t,l,s)=>{dim(.08);});
B('in abu dhabi','ab10',0.1,(t,l,s)=>{dim(.08);});
B('And why Ukrainian commanders now say','ds1',0.1,(t,l,s)=>{dim(.08);});
B('say russia\'s lies','ds4',0.1,(t,l,s)=>{dim(.08);});
B('ukraine\'s best weapons','ds2',0.1,(t,l,s)=>{dim(.08);});
S('Let\'s start where the lie started.',[56,49,3.0,3.3],(t,l,s)=>{liftId(KG_,t,s.t0,YL,{h:5,fa:.5,lw:2});ru(t,s.t0,{fa:.2});pin9(P9.bsk,'BISHKEK · 1 SEP 2026',t,s.t0+.4,YL,{dy:-56});neon([P9.bsk,[56,51],P9.khk],t,s.t0+.9,1.6,RUC,{w:5,dash:[14,9]});pin9(P9.khk,'KHARKIV REGION',t,s.t0+2.4,'#ffffff',{dy:-50});});
B('September the first.','pb1',0.1,(t,l,s)=>{dim(.08);tag('1 · THE LIE STARTS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('the capital of','pb6',0.1,(t,l,s)=>{dim(.08);});
B('A regional summit has just ended,','pb2',0.1,(t,l,s)=>{dim(.08);});
B('and putin is','pb5',0.1,(t,l,s)=>{dim(.08);});
B('reporters late into','pb4',0.1,(t,l,s)=>{dim(.08);});
B('Someone asks about the front.','pb3',0.1,(t,l,s)=>{dim(.08);});
B('the picture he','pb7',0.1,(t,l,s)=>{dim(.08);});
B('other agencies is','pb9',0.1,(t,l,s)=>{dim(.08);});
B('it fairly objective','pb8',0.1,(t,l,s)=>{dim(.08);});
B('And then he announces that Ukrainian troops have been encircled','bc5',0.1,(t,l,s)=>{dim(.08);});
B('been encircled in','ar1',0.1,(t,l,s)=>{dim(.08);});
S('According to Russian state media, he gave a size:',[37.15,50.2,8.8,9.1],(t,l,s)=>{ua(t,s.t0,{fa:.25});ringKm([37.15,50.15],12,t,s.t0+.2,RUC,{dash:[14,10]});bigLbl('460 KM² · 27 SETTLEMENTS',[37.15,50.32],t,s.t0+.8,{size:72});pin9(P9.vov,'VOVCHANSK',t,s.t0+.5,'#ffffff',{dy:-50});pin9(P9.vbk,'VELYKYI BURLUK',t,s.t0+.7,'#ffffff',{dy:56});bottomTag('PUTIN\'S CLAIM · BISHKEK, 1 SEP 2026',t,s.t0+1.2);});
B('inside two days later on','rq4',0.1,(t,l,s)=>{dim(.08);});
B('Two days later, on September third,','rm1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('RUSSIAN MoD CLAIM',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('russia\'s defence ministry','rm5',0.1,(t,l,s)=>{dim(.08);});
B('It said its forces had taken four villages near the border,','rm2',0.1,(t,l,s)=>{dim(.08);});
B('border vasylivka dovzhanka','rm4',0.1,(t,l,s)=>{dim(.08);});
B('blahodatne and slyzneve','rm7',0.1,(t,l,s)=>{dim(.08);});
B('and that around two thousand Ukrainian troops were now','rq1',0.1,(t,l,s)=>{dim(.08);});
B('now completely encircled','rq3',0.1,(t,l,s)=>{dim(.08);});
B('For the next weeks, the ministry\'s daily briefings told the same story.','rm3',0.1,(t,l,s)=>{dim(.08);});
B('briefings told the','rm6',0.1,(t,l,s)=>{dim(.08);});
B('The ring is tightening.','ar4',0.1,(t,l,s)=>{dim(.08);});
B('The cauldron is closing.','rq2',0.1,(t,l,s)=>{dim(.08);});
B('But here is the first crack.','vb1',0.1,(t,l,s)=>{dim(.08);});
S('Researchers at the Institute for the Study of War,',[37.15,50.2,8.8,9.1],(t,l,s)=>{ua(t,s.t0,{fa:.25});ringKm([37.15,50.15],12,t,s.t0+.1,GR,{dash:[8,12]});bigLbl('NO EVIDENCE OF A POCKET',[37.15,50.32],t,s.t0+1.0,{size:72});pin9(P9.vov,'VOVCHANSK',t,s.t0+.3,'#ffffff',{dy:-50});pin9(P9.vbk,'VELYKYI BURLUK',t,s.t0+.4,'#ffffff',{dy:56});bottomTag('ISW, 7 SEP 2026: CLAIMS CONTRADICT AVAILABLE EVIDENCE',t,s.t0+1.4);});
B('for the pocket and as','bc2',0.1,(t,l,s)=>{dim(.08);});
B('seventh they wrote','ar5',0.1,(t,l,s)=>{dim(.08);});
B('between vovchansk and','bc6',0.1,(t,l,s)=>{dim(.08);});
B('contradicted the available','ar3',0.1,(t,l,s)=>{dim(.08);});
B('No geolocated video of a sealed ring.','vb2',0.1,(t,l,s)=>{dim(.08);});
B('No columns of surrendering men.','vk1',0.1,(t,l,s)=>{dim(.08);});
B('No evidence of control over an area that size.','vb3',0.1,(t,l,s)=>{dim(.08);});
B('an area that','vb7',0.1,(t,l,s)=>{dim(.08);});
B('So if the pocket didn\'t exist','vb4',0.1,(t,l,s)=>{dim(.08);});
B('actually happening in','vb8',0.1,(t,l,s)=>{dim(.08);});
B('To understand that, you need to see the map Russia drew for itself.','bc4',0.1,(t,l,s)=>{dim(.08);});
B('the map russia','bc3',0.1,(t,l,s)=>{dim(.08);});
S('Look at the far north-east of Ukraine.',[34.5,49.5,5.2,6.6],(t,l,s)=>{ua(t,s.t0,{fa:.35,flag:'flag_ua'});ru(t,s.t0+.1,{fa:.3});pin9(P9.khk,'KHARKIV',t,s.t0+.8,'#ffffff',{dy:56});ping(P9.prk,t,s.t0+1.6,RUC,60);bottomTag('KHARKIV REGION · RUSSIAN BORDER',t,s.t0+1.2);});
S('Late in June, Russian forces broke across that border near the village of Artilne.',[37.3,50.22,9.6,9.9],(t,l,s)=>{ua(t,s.t0,{fa:.25});ru(t,s.t0,{fa:.25});neon(WEDGE,t,s.t0+.5,1.6,RUC,{w:9});ruler(WEDGE[0],WEDGE[2],'~9 KM WEDGE',t,s.t0+2.6,RUC);pin9(P9.prk,'PRYKOLOTNE',t,s.t0+1.0,'#ffffff',{dy:56});bigLbl('"BEAR CORNER"',[37.15,50.36],t,s.t0+4.0,{size:84});bottomTag('ARTILNE AREA · LATE JUNE 2026 · SCHEMATIC',t,s.t0+1.4);});
B('Over the summer, they pushed a wedge','ar6',0.1,(t,l,s)=>{dim(.08);});
B('kilometres deep into','ar2',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s Defence Ministry gave the operation a name.','bt5',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('RUSSIAN MoD MAP · CLAIM',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('name on its','bt3',0.1,(t,l,s)=>{dim(.08);});
B('the state news','ri2',0.1,(t,l,s)=>{dim(.08);});
B('was marked as','bt1',0.1,(t,l,s)=>{dim(.08);});
S('The plan was simple on paper.',[37.15,50.2,9.0,9.3],(t,l,s)=>{ua(t,s.t0,{fa:.25});ru(t,s.t0,{fa:.25});neon(EASTG,t,s.t0+.6,1.4,RUC,{w:8});neon(WESTG,t,s.t0+2.2,1.6,RUC,{w:8});pin9(P9.vov,'VOVCHANSK',t,s.t0+2.0,'#ffffff',{dy:-50});pin9(P9.prk,'PRYKOLOTNE',t,s.t0+3.6,YL,{dy:56});ringKm([37.18,50.15],11,t,s.t0+5.2,RUC,{dash:[14,10]});bigLbl('TARGET ~500 KM²',[37.15,50.37],t,s.t0+6.0,{size:72});bottomTag('RUSSIAN PLAN · TWO STRIKE GROUPS · SCHEMATIC (MILITARNYI)',t,s.t0+1.0);});
B('vilkhuvatka the other coming from','fl3',0.1,(t,l,s)=>{dim(.08);});
B('from vovchansk and','rj3',0.1,(t,l,s)=>{dim(.08);});
B('would meet around','bt2',0.1,(t,l,s)=>{dim(.08);});
B('a ring trapping','fl7',0.1,(t,l,s)=>{dim(.08);});
B('around riznykove target','rj6',0.1,(t,l,s)=>{dim(.08);});
B('roughly five hundred','bt6',0.1,(t,l,s)=>{dim(.08);});
B('And for a while, it was dangerous.','ri1',0.1,(t,l,s)=>{dim(.08);});
B('Not fake. Dangerous.','rj1',0.1,(t,l,s)=>{dim(.08);});
B('The commander who was sent to stop it','fl1',0.1,(t,l,s)=>{dim(.08);});
B('later described what','fl5',0.1,(t,l,s)=>{dim(.08);});
B('"The situation was dire.','fm1',0.1,(t,l,s)=>{dim(.08);});
B('army\'s advance reconnaissance','fm4',0.1,(t,l,s)=>{dim(.08);});
B('already entered prykolotne','fm2',0.1,(t,l,s)=>{dim(.08);});
B('That\'s Lieutenant Colonel Oleksandr Nastenko,','fl2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('LT. COL. OLEKSANDR NASTENKO "FLINT" · 475th ASSAULT REGIMENT',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('call sign flint','fl4',0.1,(t,l,s)=>{dim(.08);});
B('four hundred and','fl6',0.1,(t,l,s)=>{dim(.08);});
B('regiment known as','bt4',0.1,(t,l,s)=>{dim(.08);});
S('His regiment got the mission on September tenth.',[37.3,50.2,9.4,9.7],(t,l,s)=>{ua(t,s.t0,{fa:.25});neon(WEDGE,t,s.t0,.1,RUC,{w:9});pin9(P9.prk,'PRYKOLOTNE',t,s.t0+.2,'#ffffff',{dy:56});bars9([['10 SEP: MISSION',1,GR],['11 SEP: IN AREA',1,NB],['15 SEP: ASSAULT GROUPS',1,NB],['20 SEP: GO',1,YL]],t,s.t0+.6,W/2-560,H-300,{bw:260,hmax:40});bottomTag('475th ASSAULT REGIMENT "CODE 9.2"',t,s.t0+.8);});
B('They entered the area the next day.','bt9',0.1,(t,l,s)=>{dim(.08);});
B('Assault groups arrived on the fifteenth.','bt8',0.1,(t,l,s)=>{dim(.08);});
B('And then Flint made a decision','ri3',0.1,(t,l,s)=>{dim(.08);});
B('decide the whole','vb9',0.1,(t,l,s)=>{dim(.08);});
B('He did not attack the Russians where they were strongest.','fn1',0.1,(t,l,s)=>{dim(.08);});
B('they were strongest','fn2',0.1,(t,l,s)=>{dim(.08);});
S('Here\'s what Flint\'s drone teams saw.',[37.36,50.22,10.2,10.6],(t,l,s)=>{neon(WEDGE,t,s.t0,.1,RUC,{w:10});ringKm([37.36,50.21],2.4,t,s.t0+.8,RUC);tagLbl('STRONG ASSAULT GROUPS',pr([37.36,50.21])[0],pr([37.36,50.21])[1]-80,RUC,A(t,s.t0+1.2,.3));ringKm([37.42,50.31],2.4,t,s.t0+3.0,YL,{dash:[10,8]});tagLbl('WEAKER UNITS HOLD THE BASE',pr([37.42,50.31])[0],pr([37.42,50.31])[1]-80,YL,A(t,s.t0+3.4,.3));pin9(P9.prk,'PRYKOLOTNE',t,s.t0+.4,'#ffffff',{dy:56});bottomTag('SCHEMATIC · SOURCE: 475th / MILITARNYI',t,s.t0+1.0);});
B('prykolotne that was the tip','mz1',0.1,(t,l,s)=>{dim(.08);});
B('wedge the dangerous','sg2',0.1,(t,l,s)=>{dim(.08);});
B('But behind them, at the base of the wedge,','rj2',0.1,(t,l,s)=>{dim(.08);tag('2 · THE BAIT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('troops holding the','rj8',0.1,(t,l,s)=>{dim(.08);});
B('So Flint\'s plan had two parts.','mz4',0.1,(t,l,s)=>{dim(.08);});
B('And only one of them was real.','fn3',0.1,(t,l,s)=>{dim(.08);});
B('We made the decision not to storm','cc1',0.1,(t,l,s)=>{dim(.08);sub2('"We made the decision not to storm the enemy head-on,','',t,s.t0+0.3);sub2('"because the assault groups are up front,','and weaker units move in behind them to hold the ground."',t,s.t0+4.6);});
B('Part one was the bait.','tk6',0.1,(t,l,s)=>{dim(.08);});
B('On the main road into Vilkhuvatka,','tk7',0.1,(t,l,s)=>{dim(.08);});
B('two tanks rolled straight at the Russian positions and opened fire.','tk8',0.1,(t,l,s)=>{dim(.08);});
B('positions and opened','tk10',0.1,(t,l,s)=>{dim(.08);});
B('Footage released by the regiment shows camouflaged tanks','tk9',0.1,(t,l,s)=>{dim(.08);});
B('camouflaged tanks firing','tk14',0.1,(t,l,s)=>{dim(.08);});
B('and then pulling','tk12',0.1,(t,l,s)=>{dim(.08);});
B('According to the reporting on the operation,','br5',0.1,(t,l,s)=>{dim(.08);});
B('was a twenty','wr7',0.1,(t,l,s)=>{dim(.08);});
B('more than a','br10',0.1,(t,l,s)=>{dim(.08);});
B('The crews could even watch a live drone feed','mz7',0.1,(t,l,s)=>{dim(.08);});
B('feed of their','sg4',0.1,(t,l,s)=>{dim(.08);});
B('To the Russians, it looked like the big Ukrainian attack had come.','mn8',0.1,(t,l,s)=>{dim(.08);});
B('ukrainian attack had','ic6',0.1,(t,l,s)=>{dim(.08);});
B('Head-on. Right where they expected it.','br2',0.1,(t,l,s)=>{dim(.08);});
S('So Russia did what armies do.',[37.35,50.24,9.8,10.1],(t,l,s)=>{neon(WEDGE,t,s.t0,.1,RUC,{w:9});mover('flagw_truck',[[37.55,50.42],[37.45,50.33],[37.38,50.24]],t,s.t0+.4,3.0,RUC,{L:60});mover('flagw_tank',[[37.6,50.38],[37.47,50.30],[37.37,50.22]],t,s.t0+.8,3.0,RUC,{L:60});if(t>s.t0+3.6)bm([37.42,50.29],t,s.t0+3.6);if(t>s.t0+4.2)bm([37.39,50.25],t,s.t0+4.2);bottomTag('RUSSIAN RESERVES PULLED FORWARD · THEN HIT BY DRONES',t,s.t0+1.2);});
B('And that is exactly what Flint wanted.','mz2',0.1,(t,l,s)=>{dim(.08);});
B('what flint wanted','sg1',0.1,(t,l,s)=>{dim(.08);});
B('Because the moment those reserves were on the move,','fp1',0.1,(t,l,s)=>{dim(.08);});
B('move they were','fp5',0.1,(t,l,s)=>{dim(.08);});
B('Ukrainian long-range drones,','fp2',0.1,(t,l,s)=>{dim(.08);chip('18 DRONES',0,330,t,s.t0+0.4,C.amber);});
B('to the regiment\'s','fp7',0.1,(t,l,s)=>{dim(.08);});
B('reserves russia had','fp4',0.1,(t,l,s)=>{dim(.08);});
B('Now here comes part two.','fp3',0.1,(t,l,s)=>{dim(.08);});
B('part moscow never','fp6',0.1,(t,l,s)=>{dim(.08);});
B('While Russia stared at the tanks,','ds6',0.1,(t,l,s)=>{dim(.08);tag('3 · THE DEEP STRIKE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('ukrainian drones went','ds7',0.1,(t,l,s)=>{dim(.08);});
B('Not to film. To lay mines.','mn2',0.1,(t,l,s)=>{dim(.08);});
S('According to the regiment, drones mined Russian supply routes up to thirty kilometres behind the line,',[37.5,50.4,8.6,8.9],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.25});neon(WEDGE,t,s.t0,.1,RUC,{w:8});ruler([37.43,50.33],[37.6,50.58],'UP TO 30 KM INSIDE RUSSIA',t,s.t0+.8,YL);pingsIn([37.45,50.36,37.75,50.6],8,t,s.t0+1.8,YL,18,.18);bottomTag('DRONE-LAID MINES ON SUPPLY ROADS · 475th REGIMENT',t,s.t0+1.2);});
B('Every road that fed the wedge','mn3',0.1,(t,l,s)=>{dim(.08);});
B('road you might','mn6',0.1,(t,l,s)=>{dim(.08);});
B('There was a problem, though.','mz5',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('ILLUSTRATIVE',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('Inside Russia, Starlink doesn\'t work.','mz3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('ILLUSTRATIVE',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('So how do you fly drones thirty kilometres','ds3',0.1,(t,l,s)=>{dim(.08);});
B('kilometres into enemy','ds5',0.1,(t,l,s)=>{dim(.08);});
B('no satellite link','ds8',0.1,(t,l,s)=>{dim(.08);});
S('The Ukrainians built their own network.',[37.3,50.25,9.2,9.5],(t,l,s)=>{neon(WEDGE,t,s.t0,.1,RUC,{w:8});const N=[[37.05,50.12],[37.17,50.18],[37.28,50.24],[37.39,50.30],[37.5,50.37]];N.forEach((p,i)=>{ping(p,t,s.t0+.4+i*.5,NB,30);});neon(N,t,s.t0+.4,2.4,NB,{w:4,dash:[10,8]});bottomTag('RADIO REPEATER MESH · NO STARLINK INSIDE RUSSIA',t,s.t0+1.0);});
B('A mesh of radio repeaters,','rp1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('ILLUSTRATIVE',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('carrying drone control','rp5',0.1,(t,l,s)=>{dim(.08);});
B('forward hop by','rp3',0.1,(t,l,s)=>{dim(.08);});
B('Interceptor drones flew cover over Ukrainian armour.','ic1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('ILLUSTRATIVE',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('over ukrainian armour','ic3',0.1,(t,l,s)=>{dim(.08);});
B('Heavy "Vampire" bomber drones','vp1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('ILLUSTRATIVE',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('russian positions from','vp5',0.1,(t,l,s)=>{dim(.08);});
B('And then something new appeared over the battlefield.','sg3',0.1,(t,l,s)=>{dim(.08);});
B('appeared over the','sg5',0.1,(t,l,s)=>{dim(.08);});
B('A Ukrainian-made evacuation drone, called "Stargate."','sh2',0.1,(t,l,s)=>{dim(.08);});
B('called stargate a','sh4',0.1,(t,l,s)=>{dim(.08);});
B('A flying machine designed not to kill,','ic5',0.1,(t,l,s)=>{dim(.08);});
B('kill but to','br7',0.1,(t,l,s)=>{dim(.08);});
B('out of places','br3',0.1,(t,l,s)=>{dim(.08);});
B('According to the regiment, it flew seven evacuations','sh3',0.1,(t,l,s)=>{dim(.08);chip('7 EVACUATIONS',0,330,t,s.t0+0.4,C.amber);});
B('evacuations during the','wr5',0.1,(t,l,s)=>{dim(.08);});
S('Then the real attack came.',[37.36,50.24,9.8,10.1],(t,l,s)=>{neon(WEDGE,t,s.t0,.1,RUC,{w:9});neon([[37.25,50.24],[37.33,50.27],[37.40,50.28]],t,s.t0+.4,1.4,NB,{w:9});neon([[37.52,50.22],[37.46,50.25],[37.41,50.28]],t,s.t0+1.2,1.4,NB,{w:9});tagLbl('ASSAULT BN',pr([37.25,50.24])[0],pr([37.25,50.24])[1]+60,NB,A(t,s.t0+.6,.3));tagLbl('RECON BN',pr([37.52,50.22])[0],pr([37.52,50.22])[1]+60,NB,A(t,s.t0+1.4,.3));bottomTag('FLANK ATTACK CUTS THE BASE OF THE WEDGE · SCHEMATIC',t,s.t0+1.0);});
B('An assault battalion on the left.','br1',0.1,(t,l,s)=>{dim(.08);});
B('A reconnaissance battalion on the right.','br8',0.1,(t,l,s)=>{dim(.08);});
B('Tanks and American-made Bradley fighting vehicles','br4',0.1,(t,l,s)=>{dim(.08);});
B('cleared the edges','br12',0.1,(t,l,s)=>{dim(.08);});
B('Flint described it like this.','vp6',0.1,(t,l,s)=>{dim(.08);});
B('"Over the course of three weeks, by October tenth,','wr2',0.1,(t,l,s)=>{dim(.08);});
B('October tenth.','br11',0.1,(t,l,s)=>{dim(.08);});
B('complete october tenth','br9',0.1,(t,l,s)=>{dim(.08);});
S('Now remember the date of the meeting at the start of this video.',[37.3,50.22,9.4,9.7],(t,l,s)=>{neon(WEDGE,t,s.t0,.1,RUC,{w:8});ringKm([37.37,50.23],6,t,s.t0+.3,NB);bigLbl('10 OCT: UKRAINE CLOSES ITS RING',[37.3,50.36],t,s.t0+.6,{size:60});ringKm([37.15,50.15],12,t,s.t0+2.6,RUC,{dash:[14,10]});bigLbl('16 OCT: "UKRAINIANS ENCIRCLED"',[37.2,50.04],t,s.t0+2.9,{size:60});});
B('Six days after a Ukrainian regiment says it had closed its ring','br6',0.1,(t,l,s)=>{dim(.08);});
B('closed its ring','vp3',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s top general told Putin, on camera,','gm6',0.1,(t,l,s)=>{dim(.08);});
B('on camera that','gm5',0.1,(t,l,s)=>{dim(.08);});
B('a ring around','vp2',0.1,(t,l,s)=>{dim(.08);});
B('So what does that tell you about the reports reaching the man at the top?','pm1',0.1,(t,l,s)=>{dim(.08);});
B('reaching the man','pm8',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine kept the whole thing secret for weeks.','lb1',0.1,(t,l,s)=>{dim(.08);tag('4 · THE SECRET COMES OUT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('A full media blackout.','vw4',0.1,(t,l,s)=>{dim(.08);});
B('While Gerasimov was briefing Putin on his success,','vw1',0.1,(t,l,s)=>{dim(.08);});
B('success the regiment','lb2',0.1,(t,l,s)=>{dim(.08);});
B('Then, on November twentieth, it published its chronicle.','lb14',0.1,(t,l,s)=>{dim(.08);});
B('published its chronicle','lb7',0.1,(t,l,s)=>{dim(.08);});
S('Fourteen settlements back under Ukrainian control.',[37.3,50.22,9.2,9.5],(t,l,s)=>{ua(t,s.t0,{fa:.3,flag:'flag_ua'});ringKm([37.37,50.23],8,t,s.t0+.3,NB);pingsIn([37.25,50.15,37.5,50.32],14,t,s.t0+.6,NB,20,.12);bigLbl('14 SETTLEMENTS · ~200 KM²',[37.3,50.37],t,s.t0+1.0,{size:72});bottomTag('475th REGIMENT, 20 NOV 2026',t,s.t0+1.4);});
B('And, according to the regiment, Russian losses in the first phase','wr8',0.1,(t,l,s)=>{dim(.08);chip('UKRAINIAN CLAIM',0,330,t,s.t0+0.4,C.amber);});
B('the first phase','wr6',0.1,(t,l,s)=>{dim(.08);});
B('soldiers plus close','wr3',0.1,(t,l,s)=>{dim(.08);});
B('equipment weapons and','vx5',0.1,(t,l,s)=>{dim(.08);});
B('Those Russian loss figures come from the Ukrainian side','lb15',0.1,(t,l,s)=>{dim(.08);});
B('ukrainian side and','lb16',0.1,(t,l,s)=>{dim(.08);});
B('independently checked bear','lb6',0.1,(t,l,s)=>{dim(.08);});
S('Bear Trap wasn\'t alone.',[33,49,4.6,4.9],(t,l,s)=>{ua(t,s.t0,{fa:.35,flag:'flag_ua'});ru(t,s.t0,{fa:.25});ping(P9.prk,t,s.t0+.4,NB,50);bigLbl('1,356 KM² · 67 SETTLEMENTS',[32,51.6],t,s.t0+1.0,{size:80});bottomTag('BEAR TRAP + VIVALDI + WHALE · UKRAINIAN MILITARY',t,s.t0+1.4);});
B('one thousand three hundred and','vx2',0.1,(t,l,s)=>{dim(.08);});
B('and fifty six','lb4',0.1,(t,l,s)=>{dim(.08);});
B('Ukrainian commanders even made a dark joke out of it.','vw3',0.1,(t,l,s)=>{dim(.08);});
B('They publicly "thanked" Gerasimov','vx1',0.1,(t,l,s)=>{dim(.08);});
B('putin false reports','vx4',0.1,(t,l,s)=>{dim(.08);});
B('Flint himself thinks the lesson is bigger','lb17',0.1,(t,l,s)=>{dim(.08);});
B('one corner of','lb10',0.1,(t,l,s)=>{dim(.08);});
B('"They infiltrate, their combat formations are dispersed,','lb3',0.1,(t,l,s)=>{dim(.08);});
B('dispersed there is','lb9',0.1,(t,l,s)=>{dim(.08);});
B('defining the sector','lb13',0.1,(t,l,s)=>{dim(.08);});
B('found a proper','lb8',0.1,(t,l,s)=>{dim(.08);});
B('But if you think this is only a story about one battle,','lb12',0.1,(t,l,s)=>{dim(.08);});
B('one battle stay','lb5',0.1,(t,l,s)=>{dim(.08);});
B('Because the fake pocket in Kharkiv','lb11',0.1,(t,l,s)=>{dim(.08);});
B('was just the','vw6',0.1,(t,l,s)=>{dim(.08);});
B('a much bigger','vw5',0.1,(t,l,s)=>{dim(.08);});
S('And three weeks after Gerasimov\'s briefing,',[46,42,2.9,3.2],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.3});pin9(P9.mos,'MOSCOW',t,s.t0+.3,RUC,{dy:-50});pin9(P9.abu,'ABU DHABI',t,s.t0+.6,YL,{dy:-56});neon([P9.prk,P9.mos,[50,40],P9.abu],t,s.t0+.8,2.2,RUC,{w:5,dash:[14,9]});bottomTag('THE "POCKET" MAP TRAVELS TO THE PEACE TABLE',t,s.t0+1.2);});
S('November tenth. Abu Dhabi.',[46,40,2.8,3.1],(t,l,s)=>{liftId(AE_,t,s.t0,YL,{h:6,fa:.6,lw:3});ru(t,s.t0,{fa:.2});ua(t,s.t0,{fa:.3});pin9(P9.abu,'ABU DHABI TALKS · 10–11 NOV',t,s.t0+.4,YL,{dy:-56});neon([P9.mos,[46,40],P9.abu],t,s.t0+.8,1.6,RUC,{w:5,dash:[14,9]});neon([P9.kyv,[42,38],P9.abu],t,s.t0+1.2,1.6,NB,{w:5,dash:[14,9]});});
B('American, Ukrainian and Russian delegations sit down for talks.','ab3',0.1,(t,l,s)=>{dim(.08);tag('5 · THE FAKE MAP GOES TO THE TABLE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('sit down for','ab6',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s team is led by Kremlin aide Vladimir Medinsky.','ab8',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('VLADIMIR MEDINSKY · RUSSIAN FOREIGN MINISTRY VIDEO, 11 NOV',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('aide vladimir medinsky','ab5',0.1,(t,l,s)=>{dim(.08);});
B('According to President Zelensky,','ze1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('ZELENSKY, COPENHAGEN PRESS BRIEFING, 10 NOV 2026',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('So the Russians think','cd1',0.1,(t,l,s)=>{dim(.08);sub2('"So the Russians think, and they shared that,','that they really occupied half of the territory of Donbas',t,s.t0+0.3);sub2('"which we control. Really half.','It\'s not like, you know, one village."',t,s.t0+9.8);});
S('Think about what that means.',[37.6,48.5,6.8,7.1],(t,l,s)=>{ua(t,s.t0,{fa:.3});ru(t,s.t0,{fa:.25});ringKm(P9.dbs,45,t,s.t0+.3,RUC,{dash:[14,10]});bigLbl('RUSSIA\'S CLAIM: "HALF"',[37.8,49.3],t,s.t0+.8,{size:72});bottomTag('UKRAINIAN-HELD DONBAS · ZELENSKY: US SIDE CONFIRMED KYIV\'S MAP',t,s.t0+1.6);});
B('right that\'s the logic of','ze8',0.1,(t,l,s)=>{dim(.08);});
B('map at a','tm1',0.1,(t,l,s)=>{dim(.08);});
B('Zelensky\'s answer was video.','ts1',0.1,(t,l,s)=>{dim(.08);});
B('Ukrainian troops, standing in the places Russia said it had taken.','ts2',0.1,(t,l,s)=>{dim(.08);});
B('russia said it','ts10',0.1,(t,l,s)=>{dim(.08);});
B('And according to Zelensky, the American side checked the data,','ze2',0.1,(t,l,s)=>{dim(.08);});
B('the data with','ze9',0.1,(t,l,s)=>{dim(.08);});
B('in europe general','ze6',0.1,(t,l,s)=>{dim(.08);});
B('grynkewich joining the','ze3',0.1,(t,l,s)=>{dim(.08);});
B('confirmed that Ukraine\'s map matched reality.','ts3',0.1,(t,l,s)=>{dim(.08);});
B('reality not moscow\'s','ts9',0.1,(t,l,s)=>{dim(.08);});
B('The Institute for the Study of War now says','tm2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('7th AIR ASSAULT CORPS GRAPHIC: "MAP FROM THE REPORT TO PUTIN"',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('says these inflated','ab14',0.1,(t,l,s)=>{dim(.08);});
B('in its assessment','ts7',0.1,(t,l,s)=>{dim(.08);});
B('eighteenth it writes','ab9',0.1,(t,l,s)=>{dim(.08);});
B('as a negotiating','ab16',0.1,(t,l,s)=>{dim(.08);});
B('west that ukraine','ab15',0.1,(t,l,s)=>{dim(.08);});
B('And it adds something darker.','pm3',0.1,(t,l,s)=>{dim(.08);});
B('reports isw says','pm9',0.1,(t,l,s)=>{dim(.08);});
B('putin\'s own belief','pm2',0.1,(t,l,s)=>{dim(.08);});
B('win everything they','pm5',0.1,(t,l,s)=>{dim(.08);});
B('to negotiate seriously','pm4',0.1,(t,l,s)=>{dim(.08);});
B('Now here\'s the question.','pm7',0.1,(t,l,s)=>{dim(.08);});
B('Is Putin running the lie','pm6',0.1,(t,l,s)=>{dim(.08);});
B('is the lie','ab4',0.1,(t,l,s)=>{dim(.08);});
B('Fast forward to this month.','bp2',0.1,(t,l,s)=>{dim(.08);tag('6 · 8,350 vs ~100',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('On December ninth, Gerasimov sat with Putin again,','ap5',0.1,(t,l,s)=>{dim(.08);});
B('with putin again','bp3',0.1,(t,l,s)=>{dim(.08);});
B('with a map','bp5',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s mapping project DeepState compared that map with its own.','bp6',0.1,(t,l,s)=>{dim(.08);});
B('compared that map','bo2',0.1,(t,l,s)=>{dim(.08);});
S('Its finding:',[37.0,48.8,5.8,6.1],(t,l,s)=>{ua(t,s.t0,{fa:.3});ru(t,s.t0,{fa:.25});pingsIn([36.4,48.0,38.6,50.3],10,t,s.t0+.3,RUC,24,.15);bigLbl('~3,700 KM² SHADED AS RUSSIAN',[37.2,50.8],t,s.t0+.8,{size:70});pin9(P9.khk,'KHARKIV',t,s.t0+.5,'#ffffff',{dy:56});bottomTag('DEEPSTATE vs RUSSIAN MoD MAP · 9 DEC 2026',t,s.t0+1.2);});
B('regions was shaded as russian','bp4',0.1,(t,l,s)=>{dim(.08);});
B('roughly eight hundred','bo1',0.1,(t,l,s)=>{dim(.08);});
B('grey zone occupied','ap6',0.1,(t,l,s)=>{dim(.08);});
B('Then, on December seventeenth,','bo3',0.1,(t,l,s)=>{dim(.08);});
B('ministry\'s big year','ap3',0.1,(t,l,s)=>{dim(.08);});
B('Defence Minister Andrei Belousov gave Putin the number','bp1',0.1,(t,l,s)=>{dim(.08);});
B('the number for','ap2',0.1,(t,l,s)=>{dim(.08);});
B('As noted by the Supreme Commander-in-Chief,','ce1',0.1,(t,l,s)=>{dim(.08);sub2('"As noted by the Supreme Commander-in-Chief, to date','8,352 square kilometres of territory have been liberated,',t,s.t0+0.3);sub2('"a quarter more than','last year."',t,s.t0+9.2);});
S('That\'s the claim.',[33,49,4.6,4.9],(t,l,s)=>{ua(t,s.t0,{fa:.3});bars9([['CLAIM: 8,350 KM²',8350,RUC],['ISW: ~106 KM²',106,NB]],t,s.t0+.4,W/2-300,H-260,{bw:260,hmax:440});bottomTag('RUSSIAN GAINS IN 2026 · ~75× INFLATED (ISW)',t,s.t0+1.4);});
B('one hundred square kilometres by','ap4',0.1,(t,l,s)=>{dim(.08);});
B('By that count, the official figure','ap1',0.1,(t,l,s)=>{dim(.08);});
B('seventy five times','bp2',0.1,(t,l,s)=>{dim(.08);});
B('russian troops actually','bp3',0.1,(t,l,s)=>{dim(.08);});
B('And the man who led Ukraine\'s air assault forces has a name for it.','ap1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('MAJ. GEN. OLEH APOSTOL · AIR ASSAULT FORCES',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('has a name','ap5',0.1,(t,l,s)=>{dim(.08);});
B('oleh apostol told','ap6',0.1,(t,l,s)=>{dim(.08);});
B('libration on december','ap3',0.1,(t,l,s)=>{dim(.08);});
B('gerasimov is feeding','ap2',0.1,(t,l,s)=>{dim(.08);});
B('false reports about','ap4',0.1,(t,l,s)=>{dim(.08);});
B('But here\'s the twist that turns this from a scandal into a weapon.','bg1',0.1,(t,l,s)=>{dim(.08);});
B('a scandal into','bg2',0.1,(t,l,s)=>{dim(.08);});
B('This week, Ukrainian officers on the front told The New York Times','bg5',0.1,(t,l,s)=>{dim(.08);tag('7 · LIES AS A WEAPON',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('new york times','bg8',0.1,(t,l,s)=>{dim(.08);});
B('are actually giving','bg6',0.1,(t,l,s)=>{dim(.08);});
B('Ruslan Bilobrov, a battalion commander','bg3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('79th AIR ASSAULT BRIGADE',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('ukraine\'s seventy ninth','bg4',0.1,(t,l,s)=>{dim(.08);});
B('said russian artillery','bg7',0.1,(t,l,s)=>{dim(.08);});
B('often landed behind','bg9',0.1,(t,l,s)=>{dim(.08);});
B('because Russian commanders believed the Ukrainians were much further back','ds9',0.1,(t,l,s)=>{dim(.08);});
B('the ukrainians were','wf2',0.1,(t,l,s)=>{dim(.08);});
B('back than they','wf4',0.1,(t,l,s)=>{dim(.08);});
S('Military analyst Rob Lee,',[37.6,48.6,8.2,8.5],(t,l,s)=>{ua(t,s.t0,{fa:.3});ru(t,s.t0,{fa:.25});neon([[37.3,48.9],[37.55,48.7],[37.8,48.5]],t,s.t0+.3,1.0,NB,{w:7});neon([[37.42,48.97],[37.67,48.77],[37.92,48.57]],t,s.t0+1.4,1.0,RUC,{w:7,dash:[14,10]});ruler([37.55,48.7],[37.67,48.77],'10–15 KM',t,s.t0+2.6,YL);bottomTag('REAL LINE vs RUSSIAN COMMANDERS\' MAPS · ILLUSTRATIVE',t,s.t0+1.2);});
B('ten to fifteen kilometres further','wf5',0.1,(t,l,s)=>{dim(.08);});
B('forward than reality','wf1',0.1,(t,l,s)=>{dim(.08);});
B('Think about what that does in a real battle.','wf7',0.1,(t,l,s)=>{dim(.08);});
B('If your map says a village is yours,','wf8',0.1,(t,l,s)=>{dim(.08);});
B('defend it you','wf9',0.1,(t,l,s)=>{dim(.08);});
B('You plan the next push from a starting line that doesn\'t exist.','nk5',0.1,(t,l,s)=>{dim(.08);});
B('line that doesn\'t','nk3',0.1,(t,l,s)=>{dim(.08);});
B('And you send your men forward into ground you believe is safe.','nk1',0.1,(t,l,s)=>{dim(.08);});
B('you believe is','nk2',0.1,(t,l,s)=>{dim(.08);});
B('That is the hidden cost of a lie at the top.','nk7',0.1,(t,l,s)=>{dim(.08);});
B('it doesn\'t stay','nk6',0.1,(t,l,s)=>{dim(.08);});
B('It ends up in the targeting data.','fp8',0.1,(t,l,s)=>{dim(.08);});
B('And Bear Trap shows exactly how Ukraine can use it.','nk9',0.1,(t,l,s)=>{dim(.08);});
B('ukraine can use','nk8',0.1,(t,l,s)=>{dim(.08);});
B('When the enemy believes he has already won,','nk4',0.1,(t,l,s)=>{dim(.08);});
B('he stops looking','wf6',0.1,(t,l,s)=>{dim(.08);});
B('So, with all that on the table, what happens next in Kharkiv?','wf3',0.1,(t,l,s)=>{dim(.08);});
B('happens next in','nk5',0.1,(t,l,s)=>{dim(.08);});
B('First, where things stand right now.','vk2',0.1,(t,l,s)=>{dim(.08);tag('8 · WHAT NEXT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('On December eighteenth, ISW reported',[36.8,50.15,8.4,8.7],(t,l,s)=>{ua(t,s.t0,{fa:.25});ru(t,s.t0,{fa:.25});pin9(P9.khk,'KHARKIV',t,s.t0+.3,'#ffffff',{dy:56});pin9(P9.hop,'HOPTIVKA AREA · CLEARED',t,s.t0+.8,NB,{dy:-56});pin9(P9.vbk,'VELYKYI BURLUK · NO RUSSIAN ADVANCE',t,s.t0+1.6,YL,{dy:56});bottomTag('ISW, 18 DEC 2026',t,s.t0+1.2);});
B('troops had recently pushed forward','vk4',0.1,(t,l,s)=>{dim(.08);});
B('north of kharkiv','kh6',0.1,(t,l,s)=>{dim(.08);});
B('the village of','vk3',0.1,(t,l,s)=>{dim(.08);});
S('And today, December twentieth,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_berez',t,s,'Russian MoD map of its claim near Berezhne, 20 Dec 2026 · Russian MoD (claim, unconfirmed)');});
B('Ukraine has not confirmed it,','vk6',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('RUSSIAN MoD CLAIM · UNCONFIRMED',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('has reported no','kh5',0.1,(t,l,s)=>{dim(.08);});
B('advances there in','wg3',0.1,(t,l,s)=>{dim(.08);});
B('So the war of maps goes on.','kh1',0.1,(t,l,s)=>{dim(.08);});
B('Here\'s our assessment.','kh4',0.1,(t,l,s)=>{dim(.08);chip('POSSIBILITIES, NOT PREDICTIONS',0,330,t,s.t0+0.4,C.amber);});
B('possibilities not predictions','kh3',0.1,(t,l,s)=>{dim(.08);});
B('Most likely:','wg1',0.1,(t,l,s)=>{dim(.08);chip('MOST LIKELY',0,330,t,s.t0+0.4,C.amber);});
B('big paper gains','vk5',0.1,(t,l,s)=>{dim(.08);});
B('before any new','kh2',0.1,(t,l,s)=>{dim(.08);});
B('Every new number becomes a bargaining chip,','ab18',0.1,(t,l,s)=>{dim(.08);});
B('chip and every','ab17',0.1,(t,l,s)=>{dim(.08);});
B('against video within','ab11',0.1,(t,l,s)=>{dim(.08);});
B('Watch for ISW and DeepState fact-checks','wg2',0.1,(t,l,s)=>{dim(.08);});
B('after each kremlin','bc5',0.1,(t,l,s)=>{dim(.08);});
S('Possible:',[37.1,50.15,8.8,9.1],(t,l,s)=>{ua(t,s.t0,{fa:.25});ru(t,s.t0,{fa:.25});neon([[36.9,50.42],[36.94,50.29]],t,s.t0+.3,1.0,RUC,{w:8});neon([[37.45,50.4],[37.39,50.1]],t,s.t0+.8,1.0,RUC,{w:8});pin9(P9.vov,'VOVCHANSK',t,s.t0+.4,'#ffffff',{dy:-50});pin9(P9.vbk,'VELYKYI BURLUK',t,s.t0+.9,'#ffffff',{dy:56});bottomTag('SCENARIO · ANALYSIS, NOT CERTAINTY',t,s.t0+1.0);});
B('The ground is frozen,','wf4',0.1,(t,l,s)=>{dim(.08);});
B('changes and russia','wf2',0.1,(t,l,s)=>{dim(.08);});
B('If that happens, the drone-and-mine tactics','mn7',0.1,(t,l,s)=>{dim(.08);});
B('from bear trap','mn5',0.1,(t,l,s)=>{dim(.08);});
B('a much bigger','mn4',0.1,(t,l,s)=>{dim(.08);});
B('The wildcard:','pm7',0.1,(t,l,s)=>{dim(.08);chip('WILDCARD',0,330,t,s.t0+0.4,C.amber);});
B('blamed or quietly','pm8',0.1,(t,l,s)=>{dim(.08);});
B('a report that','pm3',0.1,(t,l,s)=>{dim(.08);});
B('It wouldn\'t be the first time.','rm5',0.1,(t,l,s)=>{dim(.08);});
B('If it happens, it would be a sign','nk9',0.1,(t,l,s)=>{dim(.08);});
B('the kremlin knows','pm9',0.1,(t,l,s)=>{dim(.08);});
B('If it doesn\'t, it may mean the people at the top still believe them.','pm6',0.1,(t,l,s)=>{dim(.08);});
B('at the top','pm2',0.1,(t,l,s)=>{dim(.08);});
B('So let\'s close the loops.','lb5',0.1,(t,l,s)=>{dim(.08);tag('CLOSING THE LOOPS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Was there really a pocket of two thousand Ukrainians in Kharkiv?','vb5',0.1,(t,l,s)=>{dim(.08);});
B('thousand ukrainians in','vb6',0.1,(t,l,s)=>{dim(.08);});
B('Russia says yes,','wr4',0.1,(t,l,s)=>{dim(.08);});
B('has shown no','rm1',0.1,(t,l,s)=>{dim(.08);});
B('What Ukraine has shown is a regiment','lb6',0.1,(t,l,s)=>{dim(.08);});
B('regiment that says','lb2',0.1,(t,l,s)=>{dim(.08);});
B('on october tenth','lb14',0.1,(t,l,s)=>{dim(.08);});
B('How did Bear Trap work?','tk6',0.1,(t,l,s)=>{dim(.08);});
B('Two tanks as bait.','wr2',0.1,(t,l,s)=>{dim(.08);});
B('Reserves pulled into the open.','fp5',0.1,(t,l,s)=>{dim(.08);});
B('Drones laying mines thirty kilometres inside Russia.','mn5',0.1,(t,l,s)=>{dim(.08);});
B('kilometres inside russia','mn8',0.1,(t,l,s)=>{dim(.08);});
B('A flying evacuation drone.','sh4',0.1,(t,l,s)=>{dim(.08);});
B('And an attack on the flanks while Moscow stared at the front.','br5',0.1,(t,l,s)=>{dim(.08);});
B('stared at the','br10',0.1,(t,l,s)=>{dim(.08);});
B('And why does any of this matter','bc6',0.1,(t,l,s)=>{dim(.08);});
B('one corner of','bc2',0.1,(t,l,s)=>{dim(.08);});
S('Because the same fake map travelled from a general\'s briefing to Putin\'s desk,',[45,44,2.9,3.2],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.3});pin9(P9.prk,'KHARKIV "POCKET"',t,s.t0+.3,RUC,{dy:56});pin9(P9.mos,'PUTIN\'S DESK',t,s.t0+.9,'#ffffff',{dy:-50});pin9(P9.abu,'PEACE TABLE',t,s.t0+2.6,YL,{dy:-56});neon([P9.prk,P9.mos],t,s.t0+.6,1.0,RUC,{w:6});neon([P9.mos,[50,40],P9.abu],t,s.t0+2.0,1.4,RUC,{w:6,dash:[14,9]});neon([P9.abu,[44,40],[37.9,48.7]],t,s.t0+4.6,1.4,RUC,{w:6,dash:[14,9]});pin9([37.9,48.7],'ARTILLERY PLANS',t,s.t0+5.8,RUC,{dy:56});});
B('own artillery plans a pocket','tk10',0.1,(t,l,s)=>{dim(.08);});
B('A pocket that didn\'t exist.','vb5',0.1,(t,l,s)=>{dim(.08);});
B('A trap that did.','tk8',0.1,(t,l,s)=>{dim(.08);});
B('A map that was wrong in Moscow,','lb7',0.1,(t,l,s)=>{dim(.08);});
B('right in washington','bc1',0.1,(t,l,s)=>{dim(.08);});
B('So here\'s my question for you.','br1',0.1,(t,l,s)=>{dim(.08);});
B('Do you think Putin knows the real map','fp8',0.1,(t,l,s)=>{dim(.08);});
B('map or does','pm5',0.1,(t,l,s)=>{dim(.08);});
B('tell me in','pm1',0.1,(t,l,s)=>{dim(.08);});
B('If you want to see the next part of this,','wf5',0.1,(t,l,s)=>{dim(.08);});
B('russia\'s paper gains','wf1',0.1,(t,l,s)=>{dim(.08);});
B('subscribe to Terrafile,','lb8',0.1,(t,l,s)=>{dim(.08);});
B('changed and what','lb15',0.1,(t,l,s)=>{dim(.08);});
