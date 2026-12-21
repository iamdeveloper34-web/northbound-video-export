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
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',GR='#9aa4b2',RU_='643',UA_='804',BY_='112',US_='840',AE_='784',CH_='756',DE_='276';
Object.assign(P9,{brd:[31.05,51.87],mos:[37.62,55.75],msr:[37.43,55.62],abu:[54.37,24.45],kyv:[30.52,50.45],don:[37.80,48.00],gen:[6.14,46.20],kup:[37.61,49.71],vov:[36.94,50.29],dor:[-80.35,25.81],ber:[13.40,52.52],hom:[30.98,52.43]});
function ru(t,t0,o={}){liftId(RU_,t,t0,o.col||RUC,{h:6,fa:o.fa??.3,lw:2,flag:o.flag});}
function ua(t,t0,o={}){liftId(UA_,t,t0,o.col||YL,{h:5,fa:o.fa??.35,lw:2,flag:o.flag});}
function by(t,t0,o={}){liftId(BY_,t,t0,o.col||GR,{h:4,fa:o.fa??.3,lw:2,flag:o.flag});}
function bm(ll,t,t0){const p=pr(ll);boom(p[0],p[1],t,t0);}
const PIPE=[[37.50,49.62],[37.56,49.66],[37.61,49.71],[37.66,49.73]];
// ======================= TF11 MAPS — FREED POWS SENT BACK =======================

Object.assign(V,{ea1:['foot/tf11/ea1.mp4','POW exchange, Belarus–Ukraine border · 15–16 Dec 2026 · SSU / Coordination HQ'],eb1:['foot/tf11/eb1.mp4','POW exchange, Belarus–Ukraine border · 15–16 Dec 2026 · SSU / Coordination HQ'],ed1:['foot/tf11/ed1.mp4','POW exchange, Belarus–Ukraine border · 15–16 Dec 2026 · SSU / Coordination HQ'],ed2:['foot/tf11/ed2.mp4','POW exchange, Belarus–Ukraine border · 15–16 Dec 2026 · SSU / Coordination HQ'],fb1:['foot/tf11/fb1.mp4','Freed Ukrainian POWs come home · 15 Dec 2026 · Office of the President of Ukraine'],ee1:['foot/tf11/ee1.mp4','POW exchange, Belarus–Ukraine border · 15–16 Dec 2026 · SSU / Coordination HQ'],fb2:['foot/tf11/fb2.mp4','Freed Ukrainian POWs come home · 15 Dec 2026 · Office of the President of Ukraine'],fb8:['foot/tf11/fb8.mp4','Freed Ukrainian POWs come home · 15 Dec 2026 · Office of the President of Ukraine'],ef1:['foot/tf11/ef1.mp4','POW exchange, Belarus–Ukraine border · 15–16 Dec 2026 · SSU / Coordination HQ'],ef2:['foot/tf11/ef2.mp4','POW exchange, Belarus–Ukraine border · 15–16 Dec 2026 · SSU / Coordination HQ'],ca1:['foot/tf11/ca1.mp4','Dmytro Usov, Coordination HQ for POWs · Belarus–Ukraine border, 15 Dec 2026 · Koordynatsiynyi Shtab'],ea2:['foot/tf11/ea2.mp4','POW exchange, Belarus–Ukraine border · 15–16 Dec 2026 · SSU / Coordination HQ'],eb2:['foot/tf11/eb2.mp4','POW exchange, Belarus–Ukraine border · 15–16 Dec 2026 · SSU / Coordination HQ'],fa8:['foot/tf11/fa8.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],fb3:['foot/tf11/fb3.mp4','Freed Ukrainian POWs come home · 15 Dec 2026 · Office of the President of Ukraine'],fb4:['foot/tf11/fb4.mp4','Freed Ukrainian POWs come home · 15 Dec 2026 · Office of the President of Ukraine'],fa1:['foot/tf11/fa1.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],fb7:['foot/tf11/fb7.mp4','Freed Ukrainian POWs come home · 15 Dec 2026 · Office of the President of Ukraine'],ra1:['foot/tf11/ra1.mp4','Returned Russian servicemen · 16 Dec 2026 · Russian Defence Ministry'],ra2:['foot/tf11/ra2.mp4','Returned Russian servicemen · 16 Dec 2026 · Russian Defence Ministry'],rb1:['foot/tf11/rb1.mp4','Returned Russian serviceman calls home · 16 Dec 2026 · Russian Defence Ministry'],rc1:['foot/tf11/rc1.mp4','Returned Russian servicemen chant on arrival · 16 Dec 2026 · Russian state media'],rc3:['foot/tf11/rc3.mp4','Returned Russian servicemen chant on arrival · 16 Dec 2026 · Russian state media'],rc2:['foot/tf11/rc2.mp4','Returned Russian servicemen chant on arrival · 16 Dec 2026 · Russian state media'],rb3:['foot/tf11/rb3.mp4','Returned Russian serviceman calls home · 16 Dec 2026 · Russian Defence Ministry'],rb5:['foot/tf11/rb5.mp4','Returned Russian serviceman calls home · 16 Dec 2026 · Russian Defence Ministry'],rb4:['foot/tf11/rb4.mp4','Returned Russian serviceman calls home · 16 Dec 2026 · Russian Defence Ministry'],sv1:['foot/tf11/sv1.mp4','Russian soldier surrenders to a drone · May 2026 · Border Guard "Forpost"'],sv7:['foot/tf11/sv7.mp4','Russian soldier surrenders to a drone · May 2026 · Border Guard "Forpost"'],sv2:['foot/tf11/sv2.mp4','Russian soldier surrenders to a drone · May 2026 · Border Guard "Forpost"'],ra3:['foot/tf11/ra3.mp4','Returned Russian servicemen · 16 Dec 2026 · Russian Defence Ministry'],ra4:['foot/tf11/ra4.mp4','Returned Russian servicemen · 16 Dec 2026 · Russian Defence Ministry'],ra5:['foot/tf11/ra5.mp4','Returned Russian servicemen · 16 Dec 2026 · Russian Defence Ministry'],sw1:['foot/tf11/sw1.mp4','Russian soldiers captured with drone help · 12 Dec 2026 · 110th Brigade'],sw4:['foot/tf11/sw4.mp4','Russian soldiers captured with drone help · 12 Dec 2026 · 110th Brigade'],sw5:['foot/tf11/sw5.mp4','Russian soldiers captured with drone help · 12 Dec 2026 · 110th Brigade'],pi1:['foot/tf11/pi1.mp4','Inside the Kupiansk gas pipeline · Nov 2026 · Khartiia Corps'],pi4:['foot/tf11/pi4.mp4','Inside the Kupiansk gas pipeline · Nov 2026 · Khartiia Corps'],pi3:['foot/tf11/pi3.mp4','Inside the Kupiansk gas pipeline · Nov 2026 · Khartiia Corps'],pi2:['foot/tf11/pi2.mp4','Inside the Kupiansk gas pipeline · Nov 2026 · Khartiia Corps'],rb2:['foot/tf11/rb2.mp4','Returned Russian serviceman calls home · 16 Dec 2026 · Russian Defence Ministry'],ee2:['foot/tf11/ee2.mp4','POW exchange, Belarus–Ukraine border · 15–16 Dec 2026 · SSU / Coordination HQ'],fa2:['foot/tf11/fa2.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],fa7:['foot/tf11/fa7.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],fa3:['foot/tf11/fa3.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],fa4:['foot/tf11/fa4.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],hl1:['foot/tf11/hl1.mp4','"I Want to Live" hotline · 2023 · I Want to Live project (archive)'],hl2:['foot/tf11/hl2.mp4','"I Want to Live" hotline · 2023 · I Want to Live project (archive)'],fb11:['foot/tf11/fb11.mp4','Freed Ukrainian POWs come home · 15 Dec 2026 · Office of the President of Ukraine'],fa13:['foot/tf11/fa13.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],fb6:['foot/tf11/fb6.mp4','Freed Ukrainian POWs come home · 15 Dec 2026 · Office of the President of Ukraine'],fa11:['foot/tf11/fa11.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],fa6:['foot/tf11/fa6.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],fa10:['foot/tf11/fa10.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],fa5:['foot/tf11/fa5.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],fa14:['foot/tf11/fa14.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],fa9:['foot/tf11/fa9.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],fb9:['foot/tf11/fb9.mp4','Freed Ukrainian POWs come home · 15 Dec 2026 · Office of the President of Ukraine'],fb5:['foot/tf11/fb5.mp4','Freed Ukrainian POWs come home · 15 Dec 2026 · Office of the President of Ukraine'],fb10:['foot/tf11/fb10.mp4','Freed Ukrainian POWs come home · 15 Dec 2026 · Office of the President of Ukraine'],gp1:['foot/tf11/gp1.mp4','G20 plenary, Putin on video link · Doral, 14 Dec 2026 · The White House'],fa12:['foot/tf11/fa12.mp4','Families wait for the freed POWs · Ukraine, 15 Dec 2026 · SBU'],ft1:['foot/tf11/ft1.mp4','Russian assault repelled near Pokrovsk · 16 Dec 2026 · 40th Marine Brigade'],ft5:['foot/tf11/ft5.mp4','Russian assault repelled near Pokrovsk · 16 Dec 2026 · 40th Marine Brigade'],fu1:['foot/tf11/fu1.mp4','Russian infantry under drone attack · Dec 2026 · 414th Magyar Birds'],fs1:['foot/tf11/fs1.mp4','Russian assault seen from a drone · Dec 2026 · 40th Marine Brigade'],fs4:['foot/tf11/fs4.mp4','Russian assault seen from a drone · Dec 2026 · 40th Marine Brigade'],ft2:['foot/tf11/ft2.mp4','Russian assault repelled near Pokrovsk · 16 Dec 2026 · 40th Marine Brigade'],ft9:['foot/tf11/ft9.mp4','Russian assault repelled near Pokrovsk · 16 Dec 2026 · 40th Marine Brigade'],ft8:['foot/tf11/ft8.mp4','Russian assault repelled near Pokrovsk · 16 Dec 2026 · 40th Marine Brigade'],ft7:['foot/tf11/ft7.mp4','Russian assault repelled near Pokrovsk · 16 Dec 2026 · 40th Marine Brigade'],fu2:['foot/tf11/fu2.mp4','Russian infantry under drone attack · Dec 2026 · 414th Magyar Birds'],fs2:['foot/tf11/fs2.mp4','Russian assault seen from a drone · Dec 2026 · 40th Marine Brigade'],fs7:['foot/tf11/fs7.mp4','Russian assault seen from a drone · Dec 2026 · 40th Marine Brigade'],fs5:['foot/tf11/fs5.mp4','Russian assault seen from a drone · Dec 2026 · 40th Marine Brigade'],ft3:['foot/tf11/ft3.mp4','Russian assault repelled near Pokrovsk · 16 Dec 2026 · 40th Marine Brigade'],fu3:['foot/tf11/fu3.mp4','Russian infantry under drone attack · Dec 2026 · 414th Magyar Birds'],fu8:['foot/tf11/fu8.mp4','Russian infantry under drone attack · Dec 2026 · 414th Magyar Birds'],fu7:['foot/tf11/fu7.mp4','Russian infantry under drone attack · Dec 2026 · 414th Magyar Birds'],cv3:['foot/tf11/cv3.mp4','Russian army convoy · 2022 · Russian Defence Ministry (archive, illustrative)'],cv2:['foot/tf11/cv2.mp4','Russian army convoy · 2022 · Russian Defence Ministry (archive, illustrative)'],ho1:['foot/tf11/ho1.mp4','Burdenko military hospital, Moscow region · 2024 · Russian Defence Ministry (archive)'],ho4:['foot/tf11/ho4.mp4','Burdenko military hospital, Moscow region · 2024 · Russian Defence Ministry (archive)'],ho2:['foot/tf11/ho2.mp4','Burdenko military hospital, Moscow region · 2024 · Russian Defence Ministry (archive)'],ho5:['foot/tf11/ho5.mp4','Burdenko military hospital, Moscow region · 2024 · Russian Defence Ministry (archive)'],cv6:['foot/tf11/cv6.mp4','Russian army convoy · 2022 · Russian Defence Ministry (archive, illustrative)'],fu4:['foot/tf11/fu4.mp4','Russian infantry under drone attack · Dec 2026 · 414th Magyar Birds'],hp5:['foot/tf11/hp5.mp4','Russian military hospital, Moscow · 2025 · Russian Defence Ministry (archive)'],fu9:['foot/tf11/fu9.mp4','Russian infantry under drone attack · Dec 2026 · 414th Magyar Birds'],ho3:['foot/tf11/ho3.mp4','Burdenko military hospital, Moscow region · 2024 · Russian Defence Ministry (archive)'],hp6:['foot/tf11/hp6.mp4','Russian military hospital, Moscow · 2025 · Russian Defence Ministry (archive)'],fu12:['foot/tf11/fu12.mp4','Russian infantry under drone attack · Dec 2026 · 414th Magyar Birds'],cv1:['foot/tf11/cv1.mp4','Russian army convoy · 2022 · Russian Defence Ministry (archive, illustrative)'],cv10:['foot/tf11/cv10.mp4','Russian army convoy · 2022 · Russian Defence Ministry (archive, illustrative)'],cv4:['foot/tf11/cv4.mp4','Russian army convoy · 2022 · Russian Defence Ministry (archive, illustrative)'],fu6:['foot/tf11/fu6.mp4','Russian infantry under drone attack · Dec 2026 · 414th Magyar Birds'],fu11:['foot/tf11/fu11.mp4','Russian infantry under drone attack · Dec 2026 · 414th Magyar Birds'],ft6:['foot/tf11/ft6.mp4','Russian assault repelled near Pokrovsk · 16 Dec 2026 · 40th Marine Brigade'],fu5:['foot/tf11/fu5.mp4','Russian infantry under drone attack · Dec 2026 · 414th Magyar Birds'],fu10:['foot/tf11/fu10.mp4','Russian infantry under drone attack · Dec 2026 · 414th Magyar Birds'],at1:['foot/tf11/at1.mp4','Families line the road during an exchange · 26 Jun 2025 · Coordination HQ (archive)'],at2:['foot/tf11/at2.mp4','Families line the road during an exchange · 26 Jun 2025 · Coordination HQ (archive)'],at6:['foot/tf11/at6.mp4','Families line the road during an exchange · 26 Jun 2025 · Coordination HQ (archive)'],at5:['foot/tf11/at5.mp4','Families line the road during an exchange · 26 Jun 2025 · Coordination HQ (archive)'],hp2:['foot/tf11/hp2.mp4','Russian military hospital, Moscow · 2025 · Russian Defence Ministry (archive)'],fs3:['foot/tf11/fs3.mp4','Russian assault seen from a drone · Dec 2026 · 40th Marine Brigade'],cv5:['foot/tf11/cv5.mp4','Russian army convoy · 2022 · Russian Defence Ministry (archive, illustrative)'],hp3:['foot/tf11/hp3.mp4','Russian military hospital, Moscow · 2025 · Russian Defence Ministry (archive)'],at3:['foot/tf11/at3.mp4','Families line the road during an exchange · 26 Jun 2025 · Coordination HQ (archive)'],at11:['foot/tf11/at11.mp4','Families line the road during an exchange · 26 Jun 2025 · Coordination HQ (archive)'],at7:['foot/tf11/at7.mp4','Families line the road during an exchange · 26 Jun 2025 · Coordination HQ (archive)'],at4:['foot/tf11/at4.mp4','Families line the road during an exchange · 26 Jun 2025 · Coordination HQ (archive)'],at10:['foot/tf11/at10.mp4','Families line the road during an exchange · 26 Jun 2025 · Coordination HQ (archive)'],at9:['foot/tf11/at9.mp4','Families line the road during an exchange · 26 Jun 2025 · Coordination HQ (archive)'],hp4:['foot/tf11/hp4.mp4','Russian military hospital, Moscow · 2025 · Russian Defence Ministry (archive)'],ft10:['foot/tf11/ft10.mp4','Russian assault repelled near Pokrovsk · 16 Dec 2026 · 40th Marine Brigade'],fs6:['foot/tf11/fs6.mp4','Russian assault seen from a drone · Dec 2026 · 40th Marine Brigade'],hp1:['foot/tf11/hp1.mp4','Russian military hospital, Moscow · 2025 · Russian Defence Ministry (archive)'],ft11:['foot/tf11/ft11.mp4','Russian assault repelled near Pokrovsk · 16 Dec 2026 · 40th Marine Brigade'],gq1:['foot/tf11/gq1.mp4','G20 leaders\' table, Lavrov seated · Doral, 14 Dec 2026 · European Commission'],cp1:['foot/tf11/cp1.mp4','Russian POWs in a Ukrainian camp · 2024 · I Want to Live project (archive)'],cq1:['foot/tf11/cq1.mp4','Russian POWs at work in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cr1:['foot/tf11/cr1.mp4','Russian POWs at lunch in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cq2:['foot/tf11/cq2.mp4','Russian POWs at work in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cp2:['foot/tf11/cp2.mp4','Russian POWs in a Ukrainian camp · 2024 · I Want to Live project (archive)'],cp5:['foot/tf11/cp5.mp4','Russian POWs in a Ukrainian camp · 2024 · I Want to Live project (archive)'],cp7:['foot/tf11/cp7.mp4','Russian POWs in a Ukrainian camp · 2024 · I Want to Live project (archive)'],cp3:['foot/tf11/cp3.mp4','Russian POWs in a Ukrainian camp · 2024 · I Want to Live project (archive)'],cq3:['foot/tf11/cq3.mp4','Russian POWs at work in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cr4:['foot/tf11/cr4.mp4','Russian POWs at lunch in a Ukrainian camp · 2023 · I Want to Live project (archive)'],ft4:['foot/tf11/ft4.mp4','Russian assault repelled near Pokrovsk · 16 Dec 2026 · 40th Marine Brigade'],cr2:['foot/tf11/cr2.mp4','Russian POWs at lunch in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cr3:['foot/tf11/cr3.mp4','Russian POWs at lunch in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cr10:['foot/tf11/cr10.mp4','Russian POWs at lunch in a Ukrainian camp · 2023 · I Want to Live project (archive)'],as2:['foot/tf11/as2.mp4','Freed POWs arrive by bus · 24 May 2025 · Coordination HQ (archive)'],as1:['foot/tf11/as1.mp4','Freed POWs arrive by bus · 24 May 2025 · Coordination HQ (archive)'],as4:['foot/tf11/as4.mp4','Freed POWs arrive by bus · 24 May 2025 · Coordination HQ (archive)'],cq4:['foot/tf11/cq4.mp4','Russian POWs at work in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cp9:['foot/tf11/cp9.mp4','Russian POWs in a Ukrainian camp · 2024 · I Want to Live project (archive)'],cr8:['foot/tf11/cr8.mp4','Russian POWs at lunch in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cv7:['foot/tf11/cv7.mp4','Russian army convoy · 2022 · Russian Defence Ministry (archive, illustrative)'],cv9:['foot/tf11/cv9.mp4','Russian army convoy · 2022 · Russian Defence Ministry (archive, illustrative)'],cv8:['foot/tf11/cv8.mp4','Russian army convoy · 2022 · Russian Defence Ministry (archive, illustrative)'],cr5:['foot/tf11/cr5.mp4','Russian POWs at lunch in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cq11:['foot/tf11/cq11.mp4','Russian POWs at work in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cq9:['foot/tf11/cq9.mp4','Russian POWs at work in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cp6:['foot/tf11/cp6.mp4','Russian POWs in a Ukrainian camp · 2024 · I Want to Live project (archive)'],cq8:['foot/tf11/cq8.mp4','Russian POWs at work in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cr9:['foot/tf11/cr9.mp4','Russian POWs at lunch in a Ukrainian camp · 2023 · I Want to Live project (archive)'],as3:['foot/tf11/as3.mp4','Freed POWs arrive by bus · 24 May 2025 · Coordination HQ (archive)'],cp4:['foot/tf11/cp4.mp4','Russian POWs in a Ukrainian camp · 2024 · I Want to Live project (archive)'],cp8:['foot/tf11/cp8.mp4','Russian POWs in a Ukrainian camp · 2024 · I Want to Live project (archive)'],sw2:['foot/tf11/sw2.mp4','Russian soldiers captured with drone help · 12 Dec 2026 · 110th Brigade'],sw3:['foot/tf11/sw3.mp4','Russian soldiers captured with drone help · 12 Dec 2026 · 110th Brigade'],sw6:['foot/tf11/sw6.mp4','Russian soldiers captured with drone help · 12 Dec 2026 · 110th Brigade'],cq5:['foot/tf11/cq5.mp4','Russian POWs at work in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cr6:['foot/tf11/cr6.mp4','Russian POWs at lunch in a Ukrainian camp · 2023 · I Want to Live project (archive)'],sv5:['foot/tf11/sv5.mp4','Russian soldier surrenders to a drone · May 2026 · Border Guard "Forpost"'],sv4:['foot/tf11/sv4.mp4','Russian soldier surrenders to a drone · May 2026 · Border Guard "Forpost"'],cr7:['foot/tf11/cr7.mp4','Russian POWs at lunch in a Ukrainian camp · 2023 · I Want to Live project (archive)'],at8:['foot/tf11/at8.mp4','Families line the road during an exchange · 26 Jun 2025 · Coordination HQ (archive)'],sv6:['foot/tf11/sv6.mp4','Russian soldier surrenders to a drone · May 2026 · Border Guard "Forpost"'],sv8:['foot/tf11/sv8.mp4','Russian soldier surrenders to a drone · May 2026 · Border Guard "Forpost"'],sv3:['foot/tf11/sv3.mp4','Russian soldier surrenders to a drone · May 2026 · Border Guard "Forpost"'],sv10:['foot/tf11/sv10.mp4','Russian soldier surrenders to a drone · May 2026 · Border Guard "Forpost"'],cb1:['foot/tf11/cb1.mp4','Dmitry Ivanov, captured a second time · interview, 11 Sep 2025 · I Want to Live project'],sv9:['foot/tf11/sv9.mp4','Russian soldier surrenders to a drone · May 2026 · Border Guard "Forpost"'],cq6:['foot/tf11/cq6.mp4','Russian POWs at work in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cq10:['foot/tf11/cq10.mp4','Russian POWs at work in a Ukrainian camp · 2023 · I Want to Live project (archive)'],cq7:['foot/tf11/cq7.mp4','Russian POWs at work in a Ukrainian camp · 2023 · I Want to Live project (archive)'],pj1:['foot/tf11/pj1.mp4','Inside the Kupiansk gas pipeline · Nov 2026 · Khartiia Corps'],pj2:['foot/tf11/pj2.mp4','Inside the Kupiansk gas pipeline · Nov 2026 · Khartiia Corps'],pj4:['foot/tf11/pj4.mp4','Inside the Kupiansk gas pipeline · Nov 2026 · Khartiia Corps'],vl4:['foot/tf11/vl4.mp4','Operation Veles, Kupiansk pipeline · Oct 2026 · Khartiia Corps'],pk1:['foot/tf11/pk1.mp4','Inside the Kupiansk gas pipeline · Nov 2026 · Khartiia Corps'],pk2:['foot/tf11/pk2.mp4','Inside the Kupiansk gas pipeline · Nov 2026 · Khartiia Corps'],pk3:['foot/tf11/pk3.mp4','Inside the Kupiansk gas pipeline · Nov 2026 · Khartiia Corps'],pj3:['foot/tf11/pj3.mp4','Inside the Kupiansk gas pipeline · Nov 2026 · Khartiia Corps'],vl2:['foot/tf11/vl2.mp4','Operation Veles, Kupiansk pipeline · Oct 2026 · Khartiia Corps'],ah8:['foot/tf11/ah8.mp4','Strike on the pipeline near Kupiansk · Dec 2025 · 429th Achilles Regiment'],vl1:['foot/tf11/vl1.mp4','Operation Veles, Kupiansk pipeline · Oct 2026 · Khartiia Corps'],vl3:['foot/tf11/vl3.mp4','Operation Veles, Kupiansk pipeline · Oct 2026 · Khartiia Corps'],vm2:['foot/tf11/vm2.mp4','Operation Veles, Kupiansk pipeline · Oct 2026 · Khartiia Corps'],ah7:['foot/tf11/ah7.mp4','Strike on the pipeline near Kupiansk · Dec 2025 · 429th Achilles Regiment'],vm1:['foot/tf11/vm1.mp4','Operation Veles, Kupiansk pipeline · Oct 2026 · Khartiia Corps'],vm3:['foot/tf11/vm3.mp4','Operation Veles, Kupiansk pipeline · Oct 2026 · Khartiia Corps'],vm4:['foot/tf11/vm4.mp4','Operation Veles, Kupiansk pipeline · Oct 2026 · Khartiia Corps'],pm3:['foot/tf11/pm3.mp4','Russian soldiers brought out of the pipeline · 30 Nov 2026 · Khartiia Corps'],ah1:['foot/tf11/ah1.mp4','Strike on the pipeline near Kupiansk · Dec 2025 · 429th Achilles Regiment'],ah4:['foot/tf11/ah4.mp4','Strike on the pipeline near Kupiansk · Dec 2025 · 429th Achilles Regiment'],pl1:['foot/tf11/pl1.mp4','Russian soldiers brought out of the pipeline · 30 Nov 2026 · Khartiia Corps'],ah2:['foot/tf11/ah2.mp4','Strike on the pipeline near Kupiansk · Dec 2025 · 429th Achilles Regiment'],ah9:['foot/tf11/ah9.mp4','Strike on the pipeline near Kupiansk · Dec 2025 · 429th Achilles Regiment'],ah10:['foot/tf11/ah10.mp4','Strike on the pipeline near Kupiansk · Dec 2025 · 429th Achilles Regiment'],ah3:['foot/tf11/ah3.mp4','Strike on the pipeline near Kupiansk · Dec 2025 · 429th Achilles Regiment'],ah5:['foot/tf11/ah5.mp4','Strike on the pipeline near Kupiansk · Dec 2025 · 429th Achilles Regiment'],ai1:['foot/tf11/ai1.mp4','Drone view of the pipeline exits · Dec 2026 · 429th Achilles Regiment'],ai3:['foot/tf11/ai3.mp4','Drone view of the pipeline exits · Dec 2026 · 429th Achilles Regiment'],ai2:['foot/tf11/ai2.mp4','Drone view of the pipeline exits · Dec 2026 · 429th Achilles Regiment'],pm2:['foot/tf11/pm2.mp4','Russian soldiers brought out of the pipeline · 30 Nov 2026 · Khartiia Corps'],pl3:['foot/tf11/pl3.mp4','Russian soldiers brought out of the pipeline · 30 Nov 2026 · Khartiia Corps'],pm1:['foot/tf11/pm1.mp4','Russian soldiers brought out of the pipeline · 30 Nov 2026 · Khartiia Corps'],pl2:['foot/tf11/pl2.mp4','Russian soldiers brought out of the pipeline · 30 Nov 2026 · Khartiia Corps'],ah6:['foot/tf11/ah6.mp4','Strike on the pipeline near Kupiansk · Dec 2025 · 429th Achilles Regiment'],cc1:['foot/tf11/cc1.mp4','Russian soldier rescued from the Kupiansk pipeline · 30 Nov 2026 · Khartiia Corps'],gd1:['foot/tf11/gd1.mp4','G20 welcome and family photo · Doral, 14 Dec 2026 · The White House'],gd8:['foot/tf11/gd8.mp4','G20 welcome and family photo · Doral, 14 Dec 2026 · The White House'],gd2:['foot/tf11/gd2.mp4','G20 welcome and family photo · Doral, 14 Dec 2026 · The White House'],gr1:['foot/tf11/gr1.mp4','G20 plenary session · Doral, 14 Dec 2026 · PMO India'],gr4:['foot/tf11/gr4.mp4','G20 plenary session · Doral, 14 Dec 2026 · PMO India'],gr2:['foot/tf11/gr2.mp4','G20 plenary session · Doral, 14 Dec 2026 · PMO India'],gp2:['foot/tf11/gp2.mp4','G20 plenary, Putin on video link · Doral, 14 Dec 2026 · The White House'],lv1:['foot/tf11/lv1.mp4','Sergey Lavrov arrives at the G20 · Doral, 14 Dec 2026 · Russian Foreign Ministry'],gq2:['foot/tf11/gq2.mp4','G20 leaders\' table, Lavrov seated · Doral, 14 Dec 2026 · European Commission'],gq8:['foot/tf11/gq8.mp4','G20 leaders\' table, Lavrov seated · Doral, 14 Dec 2026 · European Commission'],cd1:['foot/tf11/cd1.mp4','Chancellor Friedrich Merz to Sergey Lavrov · G20, Doral, 14 Dec 2026 · Bundesregierung'],gq10:['foot/tf11/gq10.mp4','G20 leaders\' table, Lavrov seated · Doral, 14 Dec 2026 · European Commission'],lw1:['foot/tf11/lw1.mp4','Sergey Lavrov at the G20 table · Doral, 15 Dec 2026 · Russian Foreign Ministry'],lw2:['foot/tf11/lw2.mp4','Sergey Lavrov at the G20 table · Doral, 15 Dec 2026 · Russian Foreign Ministry'],gd3:['foot/tf11/gd3.mp4','G20 welcome and family photo · Doral, 14 Dec 2026 · The White House'],gd7:['foot/tf11/gd7.mp4','G20 welcome and family photo · Doral, 14 Dec 2026 · The White House'],lv4:['foot/tf11/lv4.mp4','Sergey Lavrov arrives at the G20 · Doral, 14 Dec 2026 · Russian Foreign Ministry'],gq3:['foot/tf11/gq3.mp4','G20 leaders\' table, Lavrov seated · Doral, 14 Dec 2026 · European Commission'],gq5:['foot/tf11/gq5.mp4','G20 leaders\' table, Lavrov seated · Doral, 14 Dec 2026 · European Commission'],gp5:['foot/tf11/gp5.mp4','G20 plenary, Putin on video link · Doral, 14 Dec 2026 · The White House'],lv6:['foot/tf11/lv6.mp4','Sergey Lavrov arrives at the G20 · Doral, 14 Dec 2026 · Russian Foreign Ministry'],gd5:['foot/tf11/gd5.mp4','G20 welcome and family photo · Doral, 14 Dec 2026 · The White House'],lv5:['foot/tf11/lv5.mp4','Sergey Lavrov arrives at the G20 · Doral, 14 Dec 2026 · Russian Foreign Ministry'],lv3:['foot/tf11/lv3.mp4','Sergey Lavrov arrives at the G20 · Doral, 14 Dec 2026 · Russian Foreign Ministry'],lw3:['foot/tf11/lw3.mp4','Sergey Lavrov at the G20 table · Doral, 15 Dec 2026 · Russian Foreign Ministry'],gd6:['foot/tf11/gd6.mp4','G20 welcome and family photo · Doral, 14 Dec 2026 · The White House'],fc5:['foot/tf11/fc5.mp4','Families with photographs of the missing · Ukraine, Dec 2026 · social media'],fc3:['foot/tf11/fc3.mp4','Families with photographs of the missing · Ukraine, Dec 2026 · social media'],fc1:['foot/tf11/fc1.mp4','Families with photographs of the missing · Ukraine, Dec 2026 · social media'],fc4:['foot/tf11/fc4.mp4','Families with photographs of the missing · Ukraine, Dec 2026 · social media'],fc2:['foot/tf11/fc2.mp4','Families with photographs of the missing · Ukraine, Dec 2026 · social media'],gq7:['foot/tf11/gq7.mp4','G20 leaders\' table, Lavrov seated · Doral, 14 Dec 2026 · European Commission'],gq11:['foot/tf11/gq11.mp4','G20 leaders\' table, Lavrov seated · Doral, 14 Dec 2026 · European Commission'],gq4:['foot/tf11/gq4.mp4','G20 leaders\' table, Lavrov seated · Doral, 14 Dec 2026 · European Commission'],gq9:['foot/tf11/gq9.mp4','G20 leaders\' table, Lavrov seated · Doral, 14 Dec 2026 · European Commission'],gq6:['foot/tf11/gq6.mp4','G20 leaders\' table, Lavrov seated · Doral, 14 Dec 2026 · European Commission'],ec1:['foot/tf11/ec1.mp4','POW exchange, Belarus–Ukraine border · 15–16 Dec 2026 · SSU / Coordination HQ'],gr3:['foot/tf11/gr3.mp4','G20 plenary session · Doral, 14 Dec 2026 · PMO India']});
B('December fifteenth.','ea1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
S('A frozen road on the border between Belarus and Ukraine.',[30.8,52.0,7.6,8.0],(t,l,s)=>{ua(t,s.t0,{fa:.35});by(t,s.t0,{fa:.3});ru(t,s.t0+.1,{fa:.25});ping(P9.brd,t,s.t0+.6,YL,60);pin9(P9.brd,'BELARUS–UKRAINE BORDER',t,s.t0+.7,YL,{dy:-56});pin9(P9.hom,'GOMEL',t,s.t0+1.2,'#ffffff',{dy:-50});bottomTag('15–16 DEC 2026 · THE BIGGEST POW EXCHANGE OF THE WAR',t,s.t0+1.4);},{sx:[[0,'whoosh_long',-20]]});
B('Buses roll forward in a slow line.','eb1',0.1,(t,l,s)=>{dim(.08);});
B('Men in grey jackets step down,','ed1',0.1,(t,l,s)=>{dim(.08);});
B('blinking at the','ed2',0.1,(t,l,s)=>{dim(.08);});
B('Some of them are crying.','fb1',0.1,(t,l,s)=>{dim(.08);});
B('Some of them can barely walk.','ee1',0.1,(t,l,s)=>{dim(.08);});
B('For the first time in months,','fb2',0.1,(t,l,s)=>{dim(.08);});
B('years they are','fb8',0.1,(t,l,s)=>{dim(.08);});
B('It is the largest prisoner exchange of this entire war.','ef1',0.1,(t,l,s)=>{dim(.08);});
B('of this entire','ef2',0.1,(t,l,s)=>{dim(.08);});
B('Today is a unique, historic day.','ca1',0.1,(t,l,s)=>{dim(.08);if(t<s.t0+3.7)sub2('"Today is a unique, historic day.','',t,s.t0+0.2);if(t<s.t0+8.7)sub2('"For the first time in the whole full-scale war','we are doing a simultaneous exchange',t,s.t0+3.9);if(t<s.t0+99)sub2('"and bringing home 500 of our guys.','That is a first."',t,s.t0+8.8);});
B('Five hundred men each way on the first day.','ea2',0.1,(t,l,s)=>{dim(.08);});
B('Five hundred and two on the second.','eb2',0.1,(t,l,s)=>{dim(.08);});
S('A deal brokered in American-led peace talks in Abu Dhabi,',[42,38,3.4,3.7],(t,l,s)=>{pin9(P9.abu,'ABU DHABI · US-LED TALKS',t,s.t0+.4,NB,{dy:56});neon([P9.abu,[44,44],P9.brd],t,s.t0+.8,1.6,NB,{w:5,dash:[14,9]});pin9(P9.brd,'EXCHANGE',t,s.t0+1.6,YL,{dy:-56});bigLbl('1,702 FOR 1,702',[42,49],t,s.t0+1.8,{size:96});bottomTag('PLANNED · 1,002 EACH WAY DONE BY 16 DEC',t,s.t0+2.2);});
B('it is finished on the','fa8',0.1,(t,l,s)=>{dim(.08);});
B('On the Ukrainian side, the men are taken to hospitals.','fb3',0.1,(t,l,s)=>{dim(.08);});
B('are taken to','fb4',0.1,(t,l,s)=>{dim(.08);});
B('Families are waiting.','fa1',0.1,(t,l,s)=>{dim(.08);});
B('Many will be allowed to leave the army for good.','fb7',0.1,(t,l,s)=>{dim(.08);});
B('On the Russian side, the buses do not go home.','ra1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('RUSSIAN SIDE · 16 DEC',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('do not go','ra2',0.1,(t,l,s)=>{dim(.08);});
S('They go to a place called Mosrentgen, just outside Moscow.',[37.5,55.66,9.6,10.0],(t,l,s)=>{ru(t,s.t0,{fa:.2});pin9(P9.mos,'MOSCOW',t,s.t0+.4,'#ffffff',{dy:-56});ping(P9.msr,t,s.t0+.8,RUC,60);pin9(P9.msr,'MOSRENTGEN · SCREENING',t,s.t0+.9,RUC,{dy:56});bottomTag('PER UKRAINIAN MILITARY INTELLIGENCE (HUR)',t,s.t0+1.4);});
B('Interrogation.','rb1',0.1,(t,l,s)=>{dim(.08);});
B('Screening.','ra2',2.43,(t,l,s)=>{dim(.08);});
B('And then, according to Ukraine\'s military intelligence,','rc1',0.1,(t,l,s)=>{dim(.08);});
B('intelligence back to','rc3',0.1,(t,l,s)=>{dim(.08);});
S('Two days later, a Ukrainian project published a list.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_list0',t,s,'"I Want to Live" Telegram post, 17 Dec 2026 · I Want to Live project');});
S('Four hundred and one names.',[45,55,3.6,3.9],(t,l,s)=>{ru(t,s.t0,{fa:.35});pingsIn([30,47,60,60],18,t,s.t0+.3,RUC,16,.1);bigLbl('401',[45,62],t,s.t0+.6,{size:180});bottomTag('KILLED OR MISSING AFTER RETURNING · "I WANT TO LIVE" LIST, 17 DEC',t,s.t0+1.0);});
B('Russian soldiers who had already been through this exact moment,','rc2',0.1,(t,l,s)=>{dim(.08);});
B('moment the buses','rb3',0.1,(t,l,s)=>{dim(.08);});
B('tears and who','rb5',0.1,(t,l,s)=>{dim(.08);});
B('missing after being','rb4',0.1,(t,l,s)=>{dim(.08);});
B('And thirty-three of them did something even stranger.','sv1',0.1,(t,l,s)=>{dim(.08);});
B('something even stranger','sv7',0.1,(t,l,s)=>{dim(.08);});
B('They surrendered to Ukraine a second time.','sv2',0.1,(t,l,s)=>{dim(.08);});
B('In the next few minutes,','ra3',0.1,(t,l,s)=>{dim(.08);});
B('what really waits','ra4',0.1,(t,l,s)=>{dim(.08);});
B('after he survives','ra5',0.1,(t,l,s)=>{dim(.08);});
B('You will meet two men who came home in one summer','sw1',0.1,(t,l,s)=>{dim(.08);});
B('in one summer','sw4',0.1,(t,l,s)=>{dim(.08);});
B('ukrainian hands within','sw5',0.1,(t,l,s)=>{dim(.08);});
B('You will go underground,','pi1',0.1,(t,l,s)=>{dim(.08);});
B('pipe near kupiansk','pi4',0.1,(t,l,s)=>{dim(.08);});
B('ate mice to','pi3',0.1,(t,l,s)=>{dim(.08);});
B('waiting for a','pi2',0.1,(t,l,s)=>{dim(.08);});
B('And by the end, you will understand why','rb2',0.1,(t,l,s)=>{dim(.08);});
B('russian prisoners have','ee2',0.1,(t,l,s)=>{dim(.08);});
B('something no army','rb3',0.1,(t,l,s)=>{dim(.08);});
B('hear please don\'t','rb5',0.1,(t,l,s)=>{dim(.08);});
B('But first, let\'s be honest about the list,','fa2',0.1,(t,l,s)=>{dim(.08);});
B('because not everything','fa7',0.1,(t,l,s)=>{dim(.08);});
B('The list comes from a project called I Want to Live.','fa3',0.1,(t,l,s)=>{dim(.08);tag('1 · THE LIST',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('i want to','fa4',0.1,(t,l,s)=>{dim(.08);});
S('It was launched by Ukraine\'s military intelligence, HUR,',[30.6,50.4,8.6,9.0],(t,l,s)=>{ua(t,s.t0,{fa:.3});ping(P9.kyv,t,s.t0+.5,YL,60);pin9(P9.kyv,'KYIV · "I WANT TO LIVE" HOTLINE',t,s.t0+.6,YL,{dy:-56});bottomTag('LAUNCHED SEPT 2022 · 24-HOUR SURRENDER LINE',t,s.t0+1.2);});
B('helps russian soldiers surrender over','hl1',0.1,(t,l,s)=>{dim(.08);});
B('Over three years it has collected names,','hl2',0.1,(t,l,s)=>{dim(.08);});
B('phone numbers unit','fb11',0.1,(t,l,s)=>{dim(.08);});
B('increasingly death notices','fa13',0.1,(t,l,s)=>{dim(.08);});
S('On December seventeenth, one day after the second stage',[30,50,4,4],(t,l,s)=>{bg(1);still('img_list1',t,s,'The "I Want to Live" list, entries 1–40 · 17 Dec 2026 · I Want to Live project');});
B('Russian servicemen who had been released','fb6',0.1,(t,l,s)=>{dim(.08);});
B('captivity in earlier','fa11',0.1,(t,l,s)=>{dim(.08);});
B('back to their','fa6',0.1,(t,l,s)=>{dim(.08);});
B('or reported missing','fa10',0.1,(t,l,s)=>{dim(.08);});
S('The project\'s own words:',[30,50,4,4],(t,l,s)=>{bg(1);still('img_list2',t,s,'The "I Want to Live" list, entries 361–401 · 17 Dec 2026 · I Want to Live project');});
B('On December twenty-first, HUR put its weight behind it.','fa5',0.1,(t,l,s)=>{dim(.08);});
B('hur put its','fa14',0.1,(t,l,s)=>{dim(.08);});
B('The statement said a Russian serviceman has no say','fa9',0.1,(t,l,s)=>{dim(.08);});
B('has no say','fb9',0.1,(t,l,s)=>{dim(.08);});
B('that his only','fb5',0.1,(t,l,s)=>{dim(.08);});
B('inglorious death for','fb10',0.1,(t,l,s)=>{dim(.08);});
B('A clear reference to Vladimir Putin.','gp1',0.1,(t,l,s)=>{dim(.08);});
B('Now, this is Ukrainian intelligence talking about its enemy.','fa12',0.1,(t,l,s)=>{dim(.08);});
B('talking about its','fa8',0.1,(t,l,s)=>{dim(.08);});
B('So the obvious question is:','fb5',0.1,(t,l,s)=>{dim(.08);});
B('can any of','fb8',0.1,(t,l,s)=>{dim(.08);});
B('Someone tried.','fa8',1.58,(t,l,s)=>{dim(.08);});
S('The independent Russian outlet Agentstvo took twenty names',[45,55,3.6,3.9],(t,l,s)=>{ru(t,s.t0,{fa:.3});bigLbl('20 NAMES CHECKED',[45,63],t,s.t0+.5,{size:84});if(t>s.t0+3)bigLbl('17 FOUND · 15 DEATH RECORDS',[45,58.5],t,s.t0+3,{size:70});if(t>s.t0+7)bigLbl('12 · COMBAT INJURIES',[45,54.5],t,s.t0+7,{size:70});bottomTag('AGENTSTVO SPOT CHECK · LEAKED RUSSIAN DATABASES',t,s.t0+1.0);});
B('it found records for seventeen','rb1',0.1,(t,l,s)=>{dim(.08);});
B('fifteen had official','fa1',0.1,(t,l,s)=>{dim(.08);});
B('civil registry twelve','fb1',0.1,(t,l,s)=>{dim(.08);});
B('other combat injuries','fa4',0.1,(t,l,s)=>{dim(.08);});
B('So most of the names that could be checked were real men,','ft1',0.1,(t,l,s)=>{dim(.08);});
B('and most of','ft5',0.1,(t,l,s)=>{dim(.08);});
B('But the check also found problems.','fu1',0.1,(t,l,s)=>{dim(.08);});
B('In six cases the date of death did not match the list.','fs1',0.1,(t,l,s)=>{dim(.08);});
B('did not match','fs4',0.1,(t,l,s)=>{dim(.08);});
B('And one man, listed as dead or missing','ft2',0.1,(t,l,s)=>{dim(.08);});
B('may twenty twenty','ft9',0.1,(t,l,s)=>{dim(.08);});
B('new russian passport','ft8',0.1,(t,l,s)=>{dim(.08);});
B('a driving licence','ft7',0.1,(t,l,s)=>{dim(.08);});
B('So the list is not perfect.','fu2',0.1,(t,l,s)=>{dim(.08);});
B('And that matters, because the picture it paints','fs2',0.1,(t,l,s)=>{dim(.08);});
B('it paints does','fs7',0.1,(t,l,s)=>{dim(.08);});
B('every single name','fs5',0.1,(t,l,s)=>{dim(.08);});
S('Agentstvo calculated that the average time',[45,55,3.6,3.9],(t,l,s)=>{ru(t,s.t0,{fa:.3});bigLbl('355 DAYS',[45,61],t,s.t0+.5,{size:150});if(t>s.t0+7)bigLbl('8 MEN · UNDER 3 WEEKS',[45,55],t,s.t0+7,{size:80});bottomTag('AVERAGE TIME FROM RELEASE TO DEATH · AGENTSTVO',t,s.t0+1.0);});
B('by the list\'s own dates','fa3',0.1,(t,l,s)=>{dim(.08);});
B('died or disappeared','ed1',0.1,(t,l,s)=>{dim(.08);});
B('Three weeks.','ft3',0.1,(t,l,s)=>{dim(.08);});
B('From a bus full of cameras to an unmarked field.','fu3',0.1,(t,l,s)=>{dim(.08);});
B('to an unmarked','fu8',0.1,(t,l,s)=>{dim(.08);});
B('And the four hundred and one names are only the ones','rc3',0.1,(t,l,s)=>{dim(.08);});
B('ones somebody managed','rc1',0.1,(t,l,s)=>{dim(.08);});
B('Agentstvo estimated they cover roughly one','ra5',0.1,(t,l,s)=>{dim(.08);});
B('one in every','ra2',0.1,(t,l,s)=>{dim(.08);});
B('russia is known','ra4',0.1,(t,l,s)=>{dim(.08);});
B('To understand why this keeps happening,','fu7',0.1,(t,l,s)=>{dim(.08);tag('2 · AFTER THE BUS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('you need to','cv3',0.1,(t,l,s)=>{dim(.08);});
B('after the exchange','cv2',0.1,(t,l,s)=>{dim(.08);});
S('Step one is Mosrentgen.',[37.45,55.64,10.4,10.8],(t,l,s)=>{ping(P9.msr,t,s.t0+.3,RUC,70);pin9(P9.msr,'① MOSRENTGEN · INTERROGATION & SCREENING',t,s.t0+.4,RUC,{dy:-60});bottomTag('NEAR MOSCOW',t,s.t0+1.0);});
B('According to Ukrainian intelligence, every soldier Russia receives back','ho1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('ARCHIVE · MOSCOW REGION MILITARY HOSPITAL',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('every soldier russia','ho4',0.1,(t,l,s)=>{dim(.08);});
B('goes through interrogation','ho2',0.1,(t,l,s)=>{dim(.08);});
B('there just outside','ho5',0.1,(t,l,s)=>{dim(.08);});
B('The security services want to know what he said in captivity,','cv6',0.1,(t,l,s)=>{dim(.08);});
B('in captivity who','fu4',0.1,(t,l,s)=>{dim(.08);});
B('and whether he','hp5',0.1,(t,l,s)=>{dim(.08);});
B('Step two is the law.','fu9',0.1,(t,l,s)=>{dim(.08);});
S('In Ukraine, a soldier who comes home from captivity can be discharged.',[34,51,5.2,5.5],(t,l,s)=>{ua(t,s.t0,{fa:.4});pin9(P9.kyv,'UKRAINE · FREED POW CAN BE DISCHARGED',t,s.t0+.4,YL,{dy:-60});if(t>s.t0+3.2)ru(t,s.t0+3.2,{fa:.4});if(t>s.t0+3.4)pin9(P9.mos,'RUSSIA · NO SUCH RIGHT · BACK TO DUTY',t,s.t0+3.4,RUC,{dy:-60});bottomTag('THE LAW AFTER CAPTIVITY',t,s.t0+1.0);});
B('Under Russian law, a former prisoner of war','ho3',0.1,(t,l,s)=>{dim(.08);});
B('prisoner of war','hp6',0.1,(t,l,s)=>{dim(.08);});
B('active duty serviceman','fu12',0.1,(t,l,s)=>{dim(.08);});
B('His contract, like almost every contract','cv1',0.1,(t,l,s)=>{dim(.08);});
B('contract in russia\'s','cv10',0.1,(t,l,s)=>{dim(.08);});
B('effectively open ended','cv4',0.1,(t,l,s)=>{dim(.08);});
B('As the I Want to Live project puts it,','fu6',0.1,(t,l,s)=>{dim(.08);});
B('russian law gives','fu11',0.1,(t,l,s)=>{dim(.08);});
B('leave the army','ft6',0.1,(t,l,s)=>{dim(.08);});
B('If he comes back with all four limbs,','fu5',0.1,(t,l,s)=>{dim(.08);});
B('he goes back','fu10',0.1,(t,l,s)=>{dim(.08);});
S('And step three is the front itself.',[37.6,48.6,7.4,7.8],(t,l,s)=>{ru(t,s.t0,{fa:.25});ua(t,s.t0,{fa:.3});ping(P9.don,t,s.t0+.4,RUC,60);pin9(P9.don,'③ THE FRONT',t,s.t0+.5,RUC,{dy:-56});bottomTag('MOSRENTGEN → THE LAW → THE FRONT',t,s.t0+1.0);});
B('This is not a new story.','at1',0.1,(t,l,s)=>{dim(.08);});
B('In June twenty twenty-five, families of Russian soldiers','at2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('ARCHIVE · JUNE 2025 EXCHANGE',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('families of russian','at6',0.1,(t,l,s)=>{dim(.08);});
B('exchange went public','at5',0.1,(t,l,s)=>{dim(.08);});
S('They said their relatives were held at a base outside Moscow,',[40,52,5.0,5.3],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.3});pin9(P9.mos,'BASE OUTSIDE MOSCOW',t,s.t0+.4,'#ffffff',{dy:-56});neon([P9.mos,[39.5,52],P9.don],t,s.t0+.9,2.0,RUC,{w:6,dash:[14,9]});icon3('flagw_truck',[38.8,50.5],70,t,s.t0+1.6,{});pin9(P9.don,'OCCUPIED DONETSK',t,s.t0+2.4,RUC,{dy:56});bottomTag('JUNE 2025 · FAMILIES OF FREED POWS',t,s.t0+1.2);});
B('Still sick.','hp2',0.1,(t,l,s)=>{dim(.08);});
B('Still injured.','fs3',0.1,(t,l,s)=>{dim(.08);});
B('No leave.','cv5',0.1,(t,l,s)=>{dim(.08);});
B('No medical board.','hp3',0.1,(t,l,s)=>{dim(.08);});
B('One woman, Marina Frolova,','at3',0.1,(t,l,s)=>{dim(.08);});
B('was a prisoner','at11',0.1,(t,l,s)=>{dim(.08);});
B('video appeal directly','at7',0.1,(t,l,s)=>{dim(.08);});
B('She asked Putin not to send former prisoners','at4',0.1,(t,l,s)=>{dim(.08);});
B('prisoners back to','at10',0.1,(t,l,s)=>{dim(.08);});
B('She said their families had gone through enough.','at9',0.1,(t,l,s)=>{dim(.08);});
S('The answer came in numbers.',[45,55,3.6,3.9],(t,l,s)=>{ru(t,s.t0,{fa:.3});bigLbl('ONLY 15 SURVIVED LONG',[45,63],t,s.t0+2.5,{size:72});if(t>s.t0+9.5)bigLbl('71 DIED WITHIN A YEAR',[45,58.5],t,s.t0+9.5,{size:72});if(t>s.t0+12.5)bigLbl('46 WITHIN TWO',[45,54.5],t,s.t0+12.5,{size:72});bottomTag('VERSTKA INVESTIGATION · 2025',t,s.t0+1.0);});
B('of those it could follow','hp4',0.1,(t,l,s)=>{dim(.08);});
B('survived for an','ft10',0.1,(t,l,s)=>{dim(.08);});
B('home seventy one','fs6',0.1,(t,l,s)=>{dim(.08);});
B('year another forty','hp1',0.1,(t,l,s)=>{dim(.08);});
B('And there is a rule against all of this.','fu8',0.1,(t,l,s)=>{dim(.08);});
S('Article one hundred and seventeen of the Third Geneva Convention',[8,47,6.0,6.3],(t,l,s)=>{ping(P9.gen,t,s.t0+.4,NB,60);pin9(P9.gen,'GENEVA CONVENTION III · ARTICLE 117',t,s.t0+.5,NB,{dy:-60});bigLbl('"NO REPATRIATED POW MAY BE EMPLOYED ON ACTIVE MILITARY SERVICE"',[10,50.2],t,s.t0+1.4,{size:46});bottomTag('RUSSIA IS A SIGNATORY',t,s.t0+2.0);});
B('military service russia signed it','ft11',0.1,(t,l,s)=>{dim(.08);});
B('Russia signed it.','gq1',0.1,(t,l,s)=>{dim(.08);});
B('Some of them tried to fight it.','cp1',0.1,(t,l,s)=>{dim(.08);tag('3 · THE ONES WHO TRIED',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Quietly, and mostly alone.','cq1',0.1,(t,l,s)=>{dim(.08);});
B('Take Mikhail Surikov.','cr1',0.1,(t,l,s)=>{dim(.08);});
B('Before the war he was a locksmith','cq2',0.1,(t,l,s)=>{dim(.08);});
B('In a video filmed while he was a prisoner in Ukraine,','cp2',0.1,(t,l,s)=>{dim(.08);});
B('in november twenty','cp5',0.1,(t,l,s)=>{dim(.08);});
B('said he had','cp7',0.1,(t,l,s)=>{dim(.08);});
B('foolishness because he','cp3',0.1,(t,l,s)=>{dim(.08);});
B('After he was exchanged, he ended up back at the front.','cq3',0.1,(t,l,s)=>{dim(.08);});
B('ended up back','cr4',0.1,(t,l,s)=>{dim(.08);});
B('His words, recorded later:','ft4',0.1,(t,l,s)=>{dim(.08);});
B('they sent us','cr2',0.1,(t,l,s)=>{dim(.08);});
B('It is not possible to know whether he said that under pressure.','cr3',0.1,(t,l,s)=>{dim(.08);});
B('said that under','cr10',0.1,(t,l,s)=>{dim(.08);});
B('Another former prisoner, returned in a May twenty twenty-five swap,','as2',0.1,(t,l,s)=>{dim(.08);});
B('five swap was','as1',0.1,(t,l,s)=>{dim(.08);});
B('a single day','as4',0.1,(t,l,s)=>{dim(.08);});
B('She said he was even denied a referral','cq4',0.1,(t,l,s)=>{dim(.08);});
B('military medical commission','cp9',0.1,(t,l,s)=>{dim(.08);});
B('door that might','cr8',0.1,(t,l,s)=>{dim(.08);});
S('Two returned prisoners eventually escaped from their military base,',[40,54,5.4,5.7],(t,l,s)=>{ru(t,s.t0,{fa:.3});neon([[40.5,51.5],[39,53.5],P9.mos],t,s.t0+.6,2.2,YL,{w:5,dash:[10,10]});pin9(P9.mos,'MOSCOW · A LAWYER',t,s.t0+2.6,YL,{dy:-56});bottomTag('HITCHHIKED · PER RELATIVES (MOSCOW TIMES)',t,s.t0+1.2);});
B('Hitchhiked.','cv7',0.1,(t,l,s)=>{dim(.08);});
B('find a lawyer','cv9',0.1,(t,l,s)=>{dim(.08);});
B('From a military base, to the capital,','cv8',0.1,(t,l,s)=>{dim(.08);});
B('to ask for','cr5',0.1,(t,l,s)=>{dim(.08);});
B('That is how few options a returned Russian prisoner has.','cq11',0.1,(t,l,s)=>{dim(.08);});
B('russian prisoner has','cq9',0.1,(t,l,s)=>{dim(.08);});
S('A Russian group called Idite Lesom,',[45,55,3.6,3.9],(t,l,s)=>{ru(t,s.t0,{fa:.3});bigLbl('IDITE LESOM · "GET LOST"',[45,62],t,s.t0+.4,{size:84});if(t>s.t0+3.5)bigLbl('DOZENS OF EX-POWS ASKED FOR HELP',[45,57],t,s.t0+3.5,{size:62});bottomTag('IN A SINGLE YEAR · PER THE GROUP',t,s.t0+1.0);});
B('It said several dozen former prisoners','cp6',0.1,(t,l,s)=>{dim(.08);});
B('who were forced','cq8',0.1,(t,l,s)=>{dim(.08);});
B('a single year','cr9',0.1,(t,l,s)=>{dim(.08);});
B('And the scale keeps growing.','as3',0.1,(t,l,s)=>{dim(.08);});
S('By early this year, just over six thousand Russian soldiers',[36,52,4.6,4.9],(t,l,s)=>{ua(t,s.t0,{fa:.3});ru(t,s.t0,{fa:.3});neon([P9.brd,[34,54],P9.mos],t,s.t0+.5,1.6,RUC,{w:6,dash:[14,9]});bigLbl('6,000+',[40,57],t,s.t0+1.0,{size:150});bottomTag('RUSSIAN SOLDIERS HANDED BACK IN EXCHANGES',t,s.t0+1.4);});
S('Around seven percent of the Russian prisoners Ukraine identified',[50,35,2.0,2.2],(t,l,s)=>{ru(t,s.t0,{fa:.3});pingsIn([-10,-20,120,40],22,t,s.t0+.4,YL,14,.1);bigLbl('40+ COUNTRIES',[50,60],t,s.t0+1.2,{size:110});bottomTag('~7% OF RUSSIAN POWS ARE FOREIGN RECRUITS · HUR',t,s.t0+1.4);});
B('Each of them, if exchanged, goes into the same system.','cp4',0.1,(t,l,s)=>{dim(.08);});
B('goes into the','cp8',0.1,(t,l,s)=>{dim(.08);});
B('Which brings us to the strangest number in this story.','sw2',0.1,(t,l,s)=>{dim(.08);tag('4 · CAPTURED TWICE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('this story thirty','sw3',0.1,(t,l,s)=>{dim(.08);});
S('According to HUR, thirty-three Russian soldiers',[36,50,5.6,5.9],(t,l,s)=>{ua(t,s.t0,{fa:.3});ru(t,s.t0,{fa:.3});bigLbl('33',[36,53.5],t,s.t0+.4,{size:200});bottomTag('CAPTURED BY UKRAINE · FOR THE SECOND TIME',t,s.t0+1.0);});
S('They were exchanged, they went home,',[36,51,5.4,5.7],(t,l,s)=>{ua(t,s.t0,{fa:.3});ru(t,s.t0,{fa:.3});neon([P9.brd,[34,54],P9.mos],t,s.t0+.3,1.4,YL,{w:5,dash:[12,9]});pin9(P9.mos,'HOME?',t,s.t0+1.6,'#ffffff',{dy:-50});neon([P9.mos,[39.5,52],P9.don],t,s.t0+2.4,1.4,RUC,{w:6});pin9(P9.don,'SAME FRONT',t,s.t0+3.6,RUC,{dy:56});if(t>s.t0+5)bigLbl('CAPTURED AGAIN',[36,49],t,s.t0+5,{size:80});});
B('HUR says all of them told the same story.','sw6',0.1,(t,l,s)=>{dim(.08);});
B('No rest period.','cq5',0.1,(t,l,s)=>{dim(.08);});
B('No time at home.','cr6',0.1,(t,l,s)=>{dim(.08);});
B('Sent back to the front almost immediately.','sv5',0.1,(t,l,s)=>{dim(.08);});
B('Two of them have names.','sv4',0.1,(t,l,s)=>{dim(.08);});
B('Dmitry Ivanov and Shagaa Saktaagai.','cr7',0.1,(t,l,s)=>{dim(.08);});
B('Both went home in a prisoner swap in June twenty twenty-five.','at8',0.1,(t,l,s)=>{dim(.08);});
B('june twenty twenty','sv6',0.1,(t,l,s)=>{dim(.08);});
S('Both were in Ukrainian hands again by July.',[36.9,50.25,8.8,9.2],(t,l,s)=>{ua(t,s.t0,{fa:.3});ping(P9.vov,t,s.t0+.4,YL,60);pin9(P9.vov,'VOVCHANSK · RECAPTURED JULY 2025',t,s.t0+.5,YL,{dy:-56});bottomTag('EXCHANGED JUNE 2025 → CAPTURED AGAIN IN WEEKS',t,s.t0+1.0);});
B('One of them said returning prisoners are treated like penal troops,','sv8',0.1,(t,l,s)=>{dim(.08);});
B('penal troops the','sv3',0.1,(t,l,s)=>{dim(.08);});
B('sends first into','sv10',0.1,(t,l,s)=>{dim(.08);});
B('How old are you?','cb1',0.1,(t,l,s)=>{dim(.08);if(t<s.t0+3.0)sub2('"How old are you?"','"Twenty-one."',t,s.t0+0.1);if(t<s.t0+7.0)sub2('"Were you home after you came back?"','"No."',t,s.t0+3.0);if(t<s.t0+10.9)sub2('"Do your parents know you are a prisoner a second time?"','"Yes, they know." "How?" "I wrote a letter."',t,s.t0+7.0);if(t<s.t0+16.2)sub2('"How did it happen that you did not get home,','but ended up a prisoner again?"',t,s.t0+11.0);if(t<s.t0+99)sub2('"They sent me back to the war.','Right away."',t,s.t0+16.3);});
B('Think about what that means from the inside.','sv9',0.1,(t,l,s)=>{dim(.08);});
B('A man survives the front once.','cq6',0.1,(t,l,s)=>{dim(.08);});
B('Survives capture.','cq10',0.1,(t,l,s)=>{dim(.08);});
B('Survives months in a camp.','cq7',0.1,(t,l,s)=>{dim(.08);});
B('Gets the bus, the cameras, the flight home.','ea1',0.1,(t,l,s)=>{dim(.08);});
B('And within weeks he is back in a trench,','sv5',0.1,(t,l,s)=>{dim(.08);});
B('trench and his','sv7',0.1,(t,l,s)=>{dim(.08);});
B('is to put','sv4',0.1,(t,l,s)=>{dim(.08);});
B('That is why, as early as last year,','cq5',0.1,(t,l,s)=>{dim(.08);});
B('year ukrainian intelligence','cq3',0.1,(t,l,s)=>{dim(.08);});
B('russian prisoners had','cq4',0.1,(t,l,s)=>{dim(.08);});
B('not to be','cq2',0.1,(t,l,s)=>{dim(.08);});
B('A few even asked to join Ukraine\'s side instead.','cp5',0.1,(t,l,s)=>{dim(.08);});
B('ukraine\'s side instead','cp2',0.1,(t,l,s)=>{dim(.08);});
B('If you want to see what the front looks like','pj1',0.1,(t,l,s)=>{dim(.08);tag('5 · THE PIPE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('the men russia','pj2',0.1,(t,l,s)=>{dim(.08);});
B('go underground near','pj4',0.1,(t,l,s)=>{dim(.08);});
S('Near Kupiansk, in Ukraine\'s Kharkiv region,',[37.58,49.7,9.8,10.2],(t,l,s)=>{ua(t,s.t0,{fa:.3});pin9(P9.kup,'KUPIANSK',t,s.t0+.4,'#ffffff',{dy:-56});neon(PIPE,t,s.t0+.8,1.6,YL,{w:8});bottomTag('SOVIET-ERA GAS PIPELINE · ~1.2 M WIDE',t,s.t0+1.2);});
B('It is about one point two metres wide.','vl4',0.1,(t,l,s)=>{dim(.08);});
B('For more than a year, Russian commanders used pipes like this','pk1',0.1,(t,l,s)=>{dim(.08);});
B('pipes like this','pk2',0.1,(t,l,s)=>{dim(.08);});
B('infantry behind ukrainian','pk3',0.1,(t,l,s)=>{dim(.08);});
B('Men crawled for kilometres in the dark,','pj3',0.1,(t,l,s)=>{dim(.08);});
B('dark sometimes for','vl2',0.1,(t,l,s)=>{dim(.08);});
B('up where nobody','ah8',0.1,(t,l,s)=>{dim(.08);});
B('In October, Ukraine turned the trick around.','vl1',0.1,(t,l,s)=>{dim(.08);});
B('The Khartiia Corps of the National Guard revealed Operation Veles,','vl3',0.1,(t,l,s)=>{dim(.08);});
B('operation veles named','vm2',0.1,(t,l,s)=>{dim(.08);});
B('the slavic god','ah7',0.1,(t,l,s)=>{dim(.08);});
S('Ukrainian troops went more than fifteen kilometres underground',[37.58,49.7,9.4,9.8],(t,l,s)=>{neon(PIPE,t,s.t0+.2,1.2,YL,{w:8,dash:[16,8]});ruler(PIPE[0],PIPE[3],'15+ KM UNDERGROUND',t,s.t0+.9,YL);bottomTag('OPERATION VELES · KHARTIIA CORPS CLAIM',t,s.t0+1.4);});
B('They fought firefights inside the pipe itself.','vm1',0.1,(t,l,s)=>{dim(.08);});
B('the pipe itself','vm3',0.1,(t,l,s)=>{dim(.08);});
B('The corps said more than thirty Russian soldiers were captured','vm4',0.1,(t,l,s)=>{dim(.08);chip('KHARTIIA CLAIM',0,330,t,s.t0+0.4,C.amber);});
B('and russian losses','pm3',0.1,(t,l,s)=>{dim(.08);});
B('This was not the first time the pipe had decided a battle.','ah1',0.1,(t,l,s)=>{dim(.08);});
B('pipe had decided','ah4',0.1,(t,l,s)=>{dim(.08);});
S('Earlier in the war, Russian troops used the same kind of route',[37.6,49.71,10.4,10.8],(t,l,s)=>{neon(PIPE,t,s.t0+.2,1.0,RUC,{w:7});ping(P9.kup,t,s.t0+.7,RUC,70);pin9(P9.kup,'KUPIANSK · RUSSIANS HID FOR MONTHS',t,s.t0+.8,RUC,{dy:-60});bottomTag('MOSCOW CLAIMED THE CITY WAS TAKEN',t,s.t0+1.4);});
B('announced that the city had','pl1',0.1,(t,l,s)=>{dim(.08);});
B('A Ukrainian drone regiment called Achilles','ah2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('429th "ACHILLES" REGIMENT · DEC 2025',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('later released video','ah9',0.1,(t,l,s)=>{dim(.08);});
B('up and said','ah10',0.1,(t,l,s)=>{dim(.08);});
B('it had killed','ah3',0.1,(t,l,s)=>{dim(.08);});
B('on that sector','ah5',0.1,(t,l,s)=>{dim(.08);});
B('Ukrainian commanders described the exits as a shooting gallery:','ai1',0.1,(t,l,s)=>{dim(.08);});
B('a shooting gallery','ai3',0.1,(t,l,s)=>{dim(.08);});
B('man who crawled','ai2',0.1,(t,l,s)=>{dim(.08);});
B('Think about who gets sent into a tunnel like that.','pm2',0.1,(t,l,s)=>{dim(.08);});
B('Not elite units.','pl3',0.1,(t,l,s)=>{dim(.08);});
B('Small groups of assault infantry,','pm1',0.1,(t,l,s)=>{dim(.08);});
B('most expendable men','pl2',0.1,(t,l,s)=>{dim(.08);});
B('The same kind of men Russia is now pulling off the exchange buses.','ah6',0.1,(t,l,s)=>{dim(.08);});
B('pulling off the','ra3',0.1,(t,l,s)=>{dim(.08);});
B('And when Khartiia cut the pipe,','ah3',0.1,(t,l,s)=>{dim(.08);});
B('russian groups were','ah8',0.1,(t,l,s)=>{dim(.08);});
B('Trapped.','pl3',1.86,(t,l,s)=>{dim(.08);});
B('On November thirtieth, the brigade stormed a Russian barricade','pl1',0.1,(t,l,s)=>{dim(.08);});
B('russian barricade deep','pl3',0.1,(t,l,s)=>{dim(.08);});
B('What they found was not a fighting position.','pj3',0.1,(t,l,s)=>{dim(.08);});
B('It was a tomb that was still breathing.','pk3',0.1,(t,l,s)=>{dim(.08);});
B('The survivors said they had been there','pm1',0.1,(t,l,s)=>{dim(.08);});
B('and a half','pm3',0.1,(t,l,s)=>{dim(.08);});
B('food and almost','pm2',0.1,(t,l,s)=>{dim(.08);});
B('They had caught mice and fried them.','pi4',0.1,(t,l,s)=>{dim(.08);});
B('They drank condensation from a puddle','pj4',0.1,(t,l,s)=>{dim(.08);});
B('puddle on the','pj1',0.1,(t,l,s)=>{dim(.08);});
B('In one video, trapped soldiers say','pl2',0.1,(t,l,s)=>{dim(.08);});
B('sent two cans','vm3',0.1,(t,l,s)=>{dim(.08);});
B('of nuts for','vm1',0.1,(t,l,s)=>{dim(.08);});
B('water was basically','ah4',0.1,(t,l,s)=>{dim(.08);});
B('Six of their comrades had already died','ah1',0.1,(t,l,s)=>{dim(.08);});
B('starvation and dehydration','pj2',0.1,(t,l,s)=>{dim(.08);});
B('Did you eat a mouse?','cc1',0.1,(t,l,s)=>{dim(.08);if(t<s.t0+5.4)sub2('"Did you eat a mouse?','How many mice did you eat?"',t,s.t0+0.2);if(t<s.t0+99)sub2('"Two."','',t,s.t0+5.5);});
B('Seven men came out alive.','ah6',0.1,(t,l,s)=>{dim(.08);});
B('They are now prisoners of war.','ai1',0.1,(t,l,s)=>{dim(.08);});
B('Which means, if this story teaches anything,','ai3',0.1,(t,l,s)=>{dim(.08);});
B('that one day','ra1',0.1,(t,l,s)=>{dim(.08);});
B('bus to mosrentgen','ai2',0.1,(t,l,s)=>{dim(.08);});
B('Now zoom all the way out, to a golf resort in Florida.','gd1',0.1,(t,l,s)=>{dim(.08);tag('6 · THE QUESTION AT THE G20',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('a golf resort','gd8',0.1,(t,l,s)=>{dim(.08);});
B('December fourteenth.','gd2',0.1,(t,l,s)=>{dim(.08);});
S('The G20 summit at Trump National Doral, near Miami.',[-80.3,25.8,9.0,9.4],(t,l,s)=>{ping(P9.dor,t,s.t0+.4,NB,60);pin9(P9.dor,'TRUMP NATIONAL DORAL · G20',t,s.t0+.5,NB,{dy:-56});bottomTag('14 DEC 2026 · RUSSIA INVITED FOR THE FIRST TIME DURING THE WAR',t,s.t0+1.2);},{sx:[[0,'whoosh_long',-20]]});
B('For the first time during this war,','gr1',0.1,(t,l,s)=>{dim(.08);});
B('russia has been','gr4',0.1,(t,l,s)=>{dim(.08);});
B('under an american','gr2',0.1,(t,l,s)=>{dim(.08);});
B('Vladimir Putin speaks by video.','gp2',0.1,(t,l,s)=>{dim(.08);});
B('His foreign minister, Sergey Lavrov, sits at the table.','lv1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('SERGEY LAVROV · RUSSIAN FOREIGN MINISTER',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('And Germany\'s Chancellor, Friedrich Merz, turns to him.','gq2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('FRIEDRICH MERZ · GERMAN CHANCELLOR',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('friedrich merz turns','gq8',0.1,(t,l,s)=>{dim(.08);});
B('And since you are here, Mister Lavrov,','cd1',0.1,(t,l,s)=>{dim(.08);if(t<s.t0+4.8)sub2('"And since you are here, Mr Lavrov,','I simply want to ask you the question:',t,s.t0+0.2);if(t<s.t0+9.2)sub2('"How many soldiers from Russia','do you still want to sacrifice for this war?',t,s.t0+4.9);if(t<s.t0+99)sub2('"For this senseless war?"','',t,s.t0+9.3);});
S('Merz put Russia\'s losses at around seven hundred thousand soldiers.',[40,54,3.8,4.1],(t,l,s)=>{ru(t,s.t0,{fa:.35});bigLbl('~700,000',[40,61],t,s.t0+.4,{size:150});if(t>s.t0+5)bigLbl('"NOT ONE SQUARE KILOMETRE"',[40,55],t,s.t0+5,{size:66});bottomTag('MERZ\'S FIGURE · OFFICIAL TRANSCRIPT: "QUADRATKILOMETER"',t,s.t0+1.0);});
B('would not gain any next','gq10',0.1,(t,l,s)=>{dim(.08);});
B('According to reports from the room,','lw1',0.1,(t,l,s)=>{dim(.08);});
B('lavrov did not','lw2',0.1,(t,l,s)=>{dim(.08);});
B('He also skipped the summit\'s group photo.','gd3',0.1,(t,l,s)=>{dim(.08);});
B('group photo ukraine\'s','gd7',0.1,(t,l,s)=>{dim(.08);});
S('Ukraine\'s General Staff puts total Russian losses,',[40,54,3.8,4.1],(t,l,s)=>{ru(t,s.t0,{fa:.35});bigLbl('1.7 MILLION?',[40,61],t,s.t0+.4,{size:140});bottomTag('KILLED + WOUNDED · UKRAINIAN CLAIM · NOT VERIFIED',t,s.t0+1.0);});
B('cannot be independently verified but','lv4',0.1,(t,l,s)=>{dim(.08);});
B('But even Russia\'s harshest critics','gq3',0.1,(t,l,s)=>{dim(.08);});
B('analysts agree on','gq5',0.1,(t,l,s)=>{dim(.08);});
S('Moscow is replacing men faster than it can train them.',[45,55,3.6,3.9],(t,l,s)=>{ru(t,s.t0,{fa:.35});bigLbl('CONVICTS',[45,64],t,s.t0+3.4,{size:80});if(t>s.t0+4.4)bigLbl('DEBTORS',[45,60.5],t,s.t0+4.4,{size:80});if(t>s.t0+5.4)bigLbl('FOREIGN RECRUITS',[45,57],t,s.t0+5.4,{size:80});if(t>s.t0+6.6)bigLbl('FREED POWS',[45,53.5],t,s.t0+6.6,{size:80,col:RUC});bottomTag('HOW RUSSIA REFILLS ITS RANKS',t,s.t0+1.0);});
B('And now, men it has just got back from enemy camps.','gp5',0.1,(t,l,s)=>{dim(.08);});
B('back from enemy','lv6',0.1,(t,l,s)=>{dim(.08);});
B('Every returned prisoner is one more soldier','gd5',0.1,(t,l,s)=>{dim(.08);});
B('does not have','lv5',0.1,(t,l,s)=>{dim(.08);});
B('to or train','lv3',0.1,(t,l,s)=>{dim(.08);});
B('That is the cold arithmetic behind the bus to Mosrentgen.','lw3',0.1,(t,l,s)=>{dim(.08);});
B('the bus to','gd6',0.1,(t,l,s)=>{dim(.08);});
B('And look at the difference on the other side','fc5',0.1,(t,l,s)=>{dim(.08);tag('7 · TWO SIDES OF ONE EXCHANGE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('of the same','fc3',0.1,(t,l,s)=>{dim(.08);});
B('A Ukrainian soldier who comes home can be discharged.','fc1',0.1,(t,l,s)=>{dim(.08);});
B('home can be','fc4',0.1,(t,l,s)=>{dim(.08);});
B('He goes to a hospital, then to rehabilitation,','fc2',0.1,(t,l,s)=>{dim(.08);});
B('then to his','fb4',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s Coordination Headquarters announces every swap,','fc1',0.1,(t,l,s)=>{dim(.08);});
B('every swap and','fc5',0.1,(t,l,s)=>{dim(.08);});
B('at the border','fc3',0.1,(t,l,s)=>{dim(.08);});
B('The exchange is a national event.','fa7',0.1,(t,l,s)=>{dim(.08);});
B('In Russia, the same day is a short Defence Ministry video,','rc2',0.1,(t,l,s)=>{dim(.08);});
B('ministry video soldiers','ed2',0.1,(t,l,s)=>{dim(.08);});
B('thank you on','ea2',0.1,(t,l,s)=>{dim(.08);});
B('Then the buses leave, and the cameras do not follow.','fc4',0.1,(t,l,s)=>{dim(.08);});
B('cameras do not','fa5',0.1,(t,l,s)=>{dim(.08);});
B('Nobody films Mosrentgen.','ho4',0.1,(t,l,s)=>{dim(.08);});
S('Nobody films the trucks to Donetsk.',[40,52,5.0,5.3],(t,l,s)=>{ru(t,s.t0,{fa:.3});pin9(P9.msr,'MOSRENTGEN',t,s.t0+.3,RUC,{dy:-56});neon([P9.msr,[39.5,52],P9.don],t,s.t0+.6,1.8,RUC,{w:6,dash:[14,9]});pin9(P9.don,'DONETSK',t,s.t0+2.2,RUC,{dy:56});bottomTag('NO CAMERAS',t,s.t0+1.0);});
B('The only people counting what happens next','hl1',0.1,(t,l,s)=>{dim(.08);});
B('hotline in kyiv','hl2',0.1,(t,l,s)=>{dim(.08);});
B('russian journalists working','fa14',0.1,(t,l,s)=>{dim(.08);});
B('That is why a list of four hundred and one names,','fc2',0.1,(t,l,s)=>{dim(.08);});
B('names even an','fb3',0.1,(t,l,s)=>{dim(.08);});
B('one hits so','fb2',0.1,(t,l,s)=>{dim(.08);});
B('It is the first time anyone has tried to follow those buses','fa12',0.1,(t,l,s)=>{dim(.08);});
B('buses all the','fa9',0.1,(t,l,s)=>{dim(.08);});
B('So where does this go?','gq7',0.1,(t,l,s)=>{dim(.08);tag('8 · WHAT NEXT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Here are three scenarios,','gq11',0.1,(t,l,s)=>{dim(.08);chip('POSSIBILITIES, NOT PREDICTIONS',0,330,t,s.t0+0.4,C.amber);});
B('and analysts are','gq4',0.1,(t,l,s)=>{dim(.08);});
B('This is analysis, not certainty.','gq9',0.1,(t,l,s)=>{dim(.08);});
B('The likely scenario.','gq6',0.1,(t,l,s)=>{dim(.08);chip('MOST LIKELY',0,330,t,s.t0+0.4,C.amber);});
B('The exchanges continue, and so does the pattern.','ec1',0.1,(t,l,s)=>{dim(.08);});
S('Kyiv expects about seven hundred more Ukrainians',[30.8,52.0,7.0,7.3],(t,l,s)=>{ua(t,s.t0,{fa:.35});by(t,s.t0,{fa:.3});ping(P9.brd,t,s.t0+.4,YL,60);pin9(P9.brd,'~700 MORE · BEFORE YEAR END',t,s.t0+.5,YL,{dy:-56});bottomTag('NEXT SWAP · NO CONFIRMED DATE',t,s.t0+1.2);});
B('Each swap is a genuine humanitarian win','fb10',0.1,(t,l,s)=>{dim(.08);});
B('win for ukrainian','fb7',0.1,(t,l,s)=>{dim(.08);});
B('And unless Russian law changes,','ft9',0.1,(t,l,s)=>{dim(.08);});
B('one also hands','ft5',0.1,(t,l,s)=>{dim(.08);});
B('hundred experienced soldiers','ft8',0.1,(t,l,s)=>{dim(.08);});
B('be back at','ft1',0.1,(t,l,s)=>{dim(.08);});
B('Expect the I Want to Live list to keep growing,','gq1',0.1,(t,l,s)=>{dim(.08);});
B('keep growing and','fa13',0.1,(t,l,s)=>{dim(.08);});
B('appear on it','fa11',0.1,(t,l,s)=>{dim(.08);});
B('and fifty five','fa6',0.1,(t,l,s)=>{dim(.08);});
B('The possible scenario.','gq1',1.7,(t,l,s)=>{dim(.08);chip('POSSIBLE',0,330,t,s.t0+0.4,C.amber);});
B('More Russian prisoners refuse to go home.','sw6',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine has already said some ask not to be exchanged.','gq7',0.1,(t,l,s)=>{dim(.08);});
B('not to be','sv6',0.1,(t,l,s)=>{dim(.08);});
B('If the number of twice-captured soldiers keeps rising,','sv8',0.1,(t,l,s)=>{dim(.08);});
B('rising kyiv could','sv3',0.1,(t,l,s)=>{dim(.08);});
B('returnees a clear','sv10',0.1,(t,l,s)=>{dim(.08);});
B('go back to','sv2',0.1,(t,l,s)=>{dim(.08);});
B('That would turn every exchange into a test of loyalty','gq6',0.1,(t,l,s)=>{dim(.08);});
B('a test of','ft11',0.1,(t,l,s)=>{dim(.08);});
B('kremlin does not','ee1',0.1,(t,l,s)=>{dim(.08);});
B('The wildcard.','gq7',2.14,(t,l,s)=>{dim(.08);chip('WILDCARD',0,330,t,s.t0+0.4,C.amber);});
B('The peace talks.','gq5',0.1,(t,l,s)=>{dim(.08);});
S('This exchange was brokered in Abu Dhabi,',[54.37,24.45,8.0,8.3],(t,l,s)=>{ping(P9.abu,t,s.t0+.4,NB,60);pin9(P9.abu,'ABU DHABI · US-LED TALKS',t,s.t0+.5,NB,{dy:-56});bottomTag('THE WILDCARD · ARTICLE 117 IN A PEACE DEAL?',t,s.t0+1.2);});
B('If a future deal writes Article one hundred and seventeen','gr3',0.1,(t,l,s)=>{dim(.08);});
B('directly into its','gr4',0.1,(t,l,s)=>{dim(.08);});
B('monitors checking what','gr1',0.1,(t,l,s)=>{dim(.08);});
B('prisoners russia would','gr2',0.1,(t,l,s)=>{dim(.08);});
B('a supply of','gr3',0.1,(t,l,s)=>{dim(.08);});
B('breaking a deal','sv1',0.1,(t,l,s)=>{dim(.08);});
B('Remember the promise at the start.','eb1',0.1,(t,l,s)=>{dim(.08);tag('CLOSING',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Why would a prisoner ask not to be sent home?','sv9',0.1,(t,l,s)=>{dim(.08);});
B('Now you know.','fb8',2.73,(t,l,s)=>{dim(.08);});
B('Because for some Russian soldiers, home is not a place.','ef1',0.1,(t,l,s)=>{dim(.08);});
B('home is not','ef2',0.1,(t,l,s)=>{dim(.08);});
B('It is a bus, a screening centre,','pk1',0.1,(t,l,s)=>{dim(.08);});
B('truck to donetsk','pk2',0.1,(t,l,s)=>{dim(.08);});
B('with two cans','fb9',0.1,(t,l,s)=>{dim(.08);});
S('Four hundred and one names. Thirty-three men captured twice.',[37,53,4.4,4.7],(t,l,s)=>{ru(t,s.t0,{fa:.35});ua(t,s.t0,{fa:.3});bigLbl('401',[33,58],t,s.t0+.3,{size:150});if(t>s.t0+2.2)bigLbl('33',[42,58],t,s.t0+2.2,{size:150});bottomTag('HOW MANY MORE?',t,s.t0+5.2);});
B('And a question at a golf resort in Florida','fb6',0.1,(t,l,s)=>{dim(.08);});
B('the kremlin still','gq8',0.1,(t,l,s)=>{dim(.08);});
B('How many more?','fb1',1.8,(t,l,s)=>{dim(.08);});
B('If this story opened your eyes,','pi1',0.1,(t,l,s)=>{dim(.08);});
B('in the comments','pi3',0.1,(t,l,s)=>{dim(.08);});
B('protected by any','pi2',0.1,(t,l,s)=>{dim(.08);});
B('And subscribe to Terrafile,','eb2',0.1,(t,l,s)=>{dim(.08);});
B('you see what','ee2',0.1,(t,l,s)=>{dim(.08);});
