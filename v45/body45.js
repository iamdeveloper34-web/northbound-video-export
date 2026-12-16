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
// ======================= NB27 MAPS — SERBIA TNT BLAST / POLAND'S LAST TNT PLANT =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',GR='#9aa4b2',RS_='688',PL_='616',RU_='643',CZ_='203',EE_='233',BG_='100',SE_='752',FI_='246',GR_='300',TR_='792',UA_='804',HU_='348',BY_='112';
Object.assign(FL9,{'688':'flag_rs','300':'flag_gr','792':'flag_tr'});
Object.assign(P9,{bel:[20.457,44.817],bar:[20.26,44.65],sub:[19.67,46.10],byd:[18.00,53.12],nar:[28.19,59.38],vrb:[17.92,49.09],ozr:[20.80,52.21],emc:[23.57,41.95],mos:[37.62,55.75],kyv:[30.52,50.45],nora:[15.04,59.52],lav:[24.05,37.71],mke:[33.52,39.85],ind:[78.5,22.5],vnm:[106.0,16.5],usa:[-77.0,38.9],isr:[35.0,31.6],war:[21.01,52.23],tal:[24.75,59.44],sof:[23.32,42.70]});
function rs(t,t0,o={}){liftId(RS_,t,t0,o.col||RUC,{h:o.h??10,fa:o.fa??.5,lw:3,flag:o.flag});}
function pl(t,t0,o={}){liftId(PL_,t,t0,o.col||NB,{h:o.h??8,fa:o.fa??.5,lw:3,flag:o.flag});}
function ru(t,t0,o={}){liftId(RU_,t,t0,RUC,{h:6,fa:o.fa??.35,lw:2});}
function baric(t,t0,o={}){ring9(P9.bar,o.R||30,t,t0,RUC);pin9(P9.bar,o.lab===undefined?'PRVA ISKRA · BARIC':o.lab,t,t0+.2,RUC,{dy:o.dy??-56});}
function nitro(t,t0,o={}){ring9(P9.byd,o.R||30,t,t0,YL);pin9(P9.byd,o.lab===undefined?'NITRO-CHEM · BYDGOSZCZ':o.lab,t,t0+.2,YL,{dy:o.dy??-56});}
function shock(ll,t,t0,col=RUC){const [x,y]=pr(ll);for(let k=0;k<4;k++){const d=t-t0-k*.55;if(d<0)continue;const u=(d%2.2)/2.2;ctx.save();ctx.globalAlpha=(1-u)*.85;ctx.strokeStyle=col;ctx.lineWidth=5;ctx.shadowColor=col;ctx.shadowBlur=18;ctx.beginPath();ctx.arc(x,y,20+u*260,0,7);ctx.stroke();ctx.restore();}}
// ---- HOOK ----
// ---- PART 1 ----
// ---- PART 2 ----
// ---- PART 3 ----
// ---- CLOSE ----

Object.assign(V,{dc5:['foot/v45/dc5.mp4','Explosions seen from a road near Baric, 12 Dec 2026 · eyewitness dashcam via FACE TV'],nc1:['foot/v45/nc1.mp4','Nitro-Chem TNT plant, Bydgoszcz, Poland (archive), 2020 · PGZ'],nc10:['foot/v45/nc10.mp4','Nitro-Chem TNT plant, Bydgoszcz, Poland (archive), 2020 · PGZ'],fb2:['foot/v45/fb2.mp4','Explosions at Prva Iskra filmed by residents, Baric, 12 Dec 2026 · eyewitness video via BuleTutorijali'],fb6:['foot/v45/fb6.mp4','Explosions at Prva Iskra filmed by residents, Baric, 12 Dec 2026 · eyewitness video via BuleTutorijali'],fb4:['foot/v45/fb4.mp4','Explosions at Prva Iskra filmed by residents, Baric, 12 Dec 2026 · eyewitness video via BuleTutorijali'],fb3:['foot/v45/fb3.mp4','Explosions at Prva Iskra filmed by residents, Baric, 12 Dec 2026 · eyewitness video via BuleTutorijali'],fb5:['foot/v45/fb5.mp4','Explosions at Prva Iskra filmed by residents, Baric, 12 Dec 2026 · eyewitness video via BuleTutorijali'],dw1:['foot/v45/dw1.mp4','Dawn after the blast, Baric, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],dw10:['foot/v45/dw10.mp4','Dawn after the blast, Baric, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],nb3:['foot/v45/nb3.mp4','Fire and damaged homes after the blast, Baric, Serbia, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],nb10:['foot/v45/nb10.mp4','Fire and damaged homes after the blast, Baric, Serbia, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],rh1:['foot/v45/rh1.mp4','Rescuers search damaged houses, Baric, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],dv1:['foot/v45/dv1.mp4','Damaged homes in Baric, 12 Dec 2026 · drone video via Kreni-Promeni'],dv5:['foot/v45/dv5.mp4','Damaged homes in Baric, 12 Dec 2026 · drone video via Kreni-Promeni'],dg1:['foot/v45/dg1.mp4','Destroyed Prva Iskra site and homes, Baric, 13 Dec 2026 · drone video via Beograd24'],dg7:['foot/v45/dg7.mp4','Destroyed Prva Iskra site and homes, Baric, 13 Dec 2026 · drone video via Beograd24'],pc3:['foot/v45/pc3.mp4','Police control the road into Baric, 12 Dec 2026 · Insajder'],pc4:['foot/v45/pc4.mp4','Police control the road into Baric, 12 Dec 2026 · Insajder'],rh6:['foot/v45/rh6.mp4','Rescuers search damaged houses, Baric, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],dr1:['foot/v45/dr1.mp4','Smoke over Baric at dawn, 12 Dec 2026 · drone video, Milovan Miletic'],dr9:['foot/v45/dr9.mp4','Smoke over Baric at dawn, 12 Dec 2026 · drone video, Milovan Miletic'],dx1:['foot/v45/dx1.mp4','Smoke over Baric and the Sava valley, 12 Dec 2026 · drone video, Milovan Miletic'],dx7:['foot/v45/dx7.mp4','Smoke over Baric and the Sava valley, 12 Dec 2026 · drone video, Milovan Miletic'],bz3:['foot/v45/bz3.mp4','Bydgoszcz, Poland (archive), 2020 · City of Bydgoszcz'],pa1:['foot/v45/pa1.mp4','Polish air defence on exercise (illustrative), 2023 · Polish Armed Forces'],pa7:['foot/v45/pa7.mp4','Polish air defence on exercise (illustrative), 2023 · Polish Armed Forces'],dl6:['foot/v45/dl6.mp4','Baric and the Sava river after the blast, 12 Dec 2026 · drone video, vlad089dronpro'],dl3:['foot/v45/dl3.mp4','Baric and the Sava river after the blast, 12 Dec 2026 · drone video, vlad089dronpro'],dl2:['foot/v45/dl2.mp4','Baric and the Sava river after the blast, 12 Dec 2026 · drone video, vlad089dronpro'],rt4:['foot/v45/rt4.mp4','Rescuers search the blast area, Baric, 16 Dec 2026 · Serbian Interior Ministry (MUP)'],rt6:['foot/v45/rt6.mp4','Rescuers search the blast area, Baric, 16 Dec 2026 · Serbian Interior Ministry (MUP)'],mh4:['foot/v45/mh4.mp4','Munitions hub, Ramstein, Germany (illustrative), 2025 · DVIDS'],mh10:['foot/v45/mh10.mp4','Munitions hub, Ramstein, Germany (illustrative), 2025 · DVIDS'],ms1:['foot/v45/ms1.mp4','Munitions storage in Europe (illustrative), 2025 · DVIDS'],ms5:['foot/v45/ms5.mp4','Munitions storage in Europe (illustrative), 2025 · DVIDS'],nc12:['foot/v45/nc12.mp4','Nitro-Chem TNT plant, Bydgoszcz, Poland (archive), 2020 · PGZ'],nc8:['foot/v45/nc8.mp4','Nitro-Chem TNT plant, Bydgoszcz, Poland (archive), 2020 · PGZ'],nc9:['foot/v45/nc9.mp4','Nitro-Chem TNT plant, Bydgoszcz, Poland (archive), 2020 · PGZ'],pp4:['foot/v45/pp4.mp4','Polish territorial defence soldiers on patrol (illustrative), 2026 · Polish Armed Forces'],dx2:['foot/v45/dx2.mp4','Smoke over Baric and the Sava valley, 12 Dec 2026 · drone video, Milovan Miletic'],dx6:['foot/v45/dx6.mp4','Smoke over Baric and the Sava valley, 12 Dec 2026 · drone video, Milovan Miletic'],dg2:['foot/v45/dg2.mp4','Destroyed Prva Iskra site and homes, Baric, 13 Dec 2026 · drone video via Beograd24'],dg4:['foot/v45/dg4.mp4','Destroyed Prva Iskra site and homes, Baric, 13 Dec 2026 · drone video via Beograd24'],dr2:['foot/v45/dr2.mp4','Smoke over Baric at dawn, 12 Dec 2026 · drone video, Milovan Miletic'],pi1:['foot/v45/pi1.mp4','Prva Iskra plant before the blast, Baric, Oct 2026 · Serbian Ministry of Defence'],pi5:['foot/v45/pi5.mp4','Prva Iskra plant before the blast, Baric, Oct 2026 · Serbian Ministry of Defence'],pi4:['foot/v45/pi4.mp4','Prva Iskra plant before the blast, Baric, Oct 2026 · Serbian Ministry of Defence'],dg3:['foot/v45/dg3.mp4','Destroyed Prva Iskra site and homes, Baric, 13 Dec 2026 · drone video via Beograd24'],dg5:['foot/v45/dg5.mp4','Destroyed Prva Iskra site and homes, Baric, 13 Dec 2026 · drone video via Beograd24'],nb7:['foot/v45/nb7.mp4','Fire and damaged homes after the blast, Baric, Serbia, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],nb2:['foot/v45/nb2.mp4','Fire and damaged homes after the blast, Baric, Serbia, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],dw5:['foot/v45/dw5.mp4','Dawn after the blast, Baric, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],nb5:['foot/v45/nb5.mp4','Fire and damaged homes after the blast, Baric, Serbia, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],nb12:['foot/v45/nb12.mp4','Fire and damaged homes after the blast, Baric, Serbia, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],bq2:['foot/v45/bq2.mp4','Blood donors queue in Belgrade, 12 Dec 2026 · Masina'],bq3:['foot/v45/bq3.mp4','Blood donors queue in Belgrade, 12 Dec 2026 · Masina'],dl9:['foot/v45/dl9.mp4','Baric and the Sava river after the blast, 12 Dec 2026 · drone video, vlad089dronpro'],pi6:['foot/v45/pi6.mp4','Prva Iskra plant before the blast, Baric, Oct 2026 · Serbian Ministry of Defence'],pi7:['foot/v45/pi7.mp4','Prva Iskra plant before the blast, Baric, Oct 2026 · Serbian Ministry of Defence'],pi3:['foot/v45/pi3.mp4','Prva Iskra plant before the blast, Baric, Oct 2026 · Serbian Ministry of Defence'],pi2:['foot/v45/pi2.mp4','Prva Iskra plant before the blast, Baric, Oct 2026 · Serbian Ministry of Defence'],dg8:['foot/v45/dg8.mp4','Destroyed Prva Iskra site and homes, Baric, 13 Dec 2026 · drone video via Beograd24'],dg9:['foot/v45/dg9.mp4','Destroyed Prva Iskra site and homes, Baric, 13 Dec 2026 · drone video via Beograd24'],rt1:['foot/v45/rt1.mp4','Rescuers search the blast area, Baric, 16 Dec 2026 · Serbian Interior Ministry (MUP)'],cu1:['foot/v45/cu1.mp4','Acting President Aleksandar Cupic after the National Security Council, 13 Dec 2026 · National Assembly of Serbia'],cu3:['foot/v45/cu3.mp4','Acting President Aleksandar Cupic after the National Security Council, 13 Dec 2026 · National Assembly of Serbia'],cu2:['foot/v45/cu2.mp4','Acting President Aleksandar Cupic after the National Security Council, 13 Dec 2026 · National Assembly of Serbia'],pd1:['foot/v45/pd1.mp4','Interior Ministry meeting on securing the area, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],pd4:['foot/v45/pd4.mp4','Interior Ministry meeting on securing the area, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],pd3:['foot/v45/pd3.mp4','Interior Ministry meeting on securing the area, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],fl10:['foot/v45/fl10.mp4','Flags at half-mast, Belgrade, 13 Dec 2026 · Blic'],rt8:['foot/v45/rt8.mp4','Rescuers search the blast area, Baric, 16 Dec 2026 · Serbian Interior Ministry (MUP)'],dl11:['foot/v45/dl11.mp4','Baric and the Sava river after the blast, 12 Dec 2026 · drone video, vlad089dronpro'],dl8:['foot/v45/dl8.mp4','Baric and the Sava river after the blast, 12 Dec 2026 · drone video, vlad089dronpro'],gs1:['foot/v45/gs1.mp4','Defence Minister Bratislav Gasic at a Military Medical Academy meeting, 12 Dec 2026 · Serbian Ministry of Defence'],gs2:['foot/v45/gs2.mp4','Defence Minister Bratislav Gasic at a Military Medical Academy meeting, 12 Dec 2026 · Serbian Ministry of Defence'],dv3:['foot/v45/dv3.mp4','Damaged homes in Baric, 12 Dec 2026 · drone video via Kreni-Promeni'],pd5:['foot/v45/pd5.mp4','Interior Ministry meeting on securing the area, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],pd2:['foot/v45/pd2.mp4','Interior Ministry meeting on securing the area, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],dx3:['foot/v45/dx3.mp4','Smoke over Baric and the Sava valley, 12 Dec 2026 · drone video, Milovan Miletic'],dg6:['foot/v45/dg6.mp4','Destroyed Prva Iskra site and homes, Baric, 13 Dec 2026 · drone video via Beograd24'],fm1:['foot/v45/fm1.mp4','Flags at half-mast in Serbia, 13 Dec 2026 · Kontakt Plus'],nb4:['foot/v45/nb4.mp4','Fire and damaged homes after the blast, Baric, Serbia, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],rh2:['foot/v45/rh2.mp4','Rescuers search damaged houses, Baric, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],rh5:['foot/v45/rh5.mp4','Rescuers search damaged houses, Baric, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],rh3:['foot/v45/rh3.mp4','Rescuers search damaged houses, Baric, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],dl4:['foot/v45/dl4.mp4','Baric and the Sava river after the blast, 12 Dec 2026 · drone video, vlad089dronpro'],dl10:['foot/v45/dl10.mp4','Baric and the Sava river after the blast, 12 Dec 2026 · drone video, vlad089dronpro'],dl7:['foot/v45/dl7.mp4','Baric and the Sava river after the blast, 12 Dec 2026 · drone video, vlad089dronpro'],dl12:['foot/v45/dl12.mp4','Baric and the Sava river after the blast, 12 Dec 2026 · drone video, vlad089dronpro'],ms3:['foot/v45/ms3.mp4','Munitions storage in Europe (illustrative), 2025 · DVIDS'],ms4:['foot/v45/ms4.mp4','Munitions storage in Europe (illustrative), 2025 · DVIDS'],ub2:['foot/v45/ub2.mp4','Ukrainian rocket artillery (illustrative), Mar 2026 · 26th Artillery Brigade, Armed Forces of Ukraine'],nv2:['foot/v45/nv2.mp4','Narva border crossing, Estonia, 30 Nov 2026 · AP'],mh1:['foot/v45/mh1.mp4','Munitions hub, Ramstein, Germany (illustrative), 2025 · DVIDS'],zk1:['foot/v45/zk1.mp4','Maria Zakharova, Russian Foreign Ministry briefing, 30 Sep 2026 · Russian MFA'],zk3:['foot/v45/zk3.mp4','Maria Zakharova, Russian Foreign Ministry briefing, 30 Sep 2026 · Russian MFA'],th1:['foot/v45/th1.mp4','Threod Systems drone launcher demo, Estonia (illustrative), Nov 2026 · Threod Systems'],kr2:['foot/v45/kr2.mp4','Krusik shell factory, Valjevo, Serbia (illustrative), Sep 2026 · Serbian Ministry of Defence'],kr3:['foot/v45/kr3.mp4','Krusik shell factory, Valjevo, Serbia (illustrative), Sep 2026 · Serbian Ministry of Defence'],kr4:['foot/v45/kr4.mp4','Krusik shell factory, Valjevo, Serbia (illustrative), Sep 2026 · Serbian Ministry of Defence'],ua1:['foot/v45/ua1.mp4','Ukrainian artillery firing (illustrative), Sep 2026 · 26th Artillery Brigade, Armed Forces of Ukraine'],ua3:['foot/v45/ua3.mp4','Ukrainian artillery firing (illustrative), Sep 2026 · 26th Artillery Brigade, Armed Forces of Ukraine'],ua5:['foot/v45/ua5.mp4','Ukrainian artillery firing (illustrative), Sep 2026 · 26th Artillery Brigade, Armed Forces of Ukraine'],th3:['foot/v45/th3.mp4','Threod Systems drone launcher demo, Estonia (illustrative), Nov 2026 · Threod Systems'],th2:['foot/v45/th2.mp4','Threod Systems drone launcher demo, Estonia (illustrative), Nov 2026 · Threod Systems'],th4:['foot/v45/th4.mp4','Threod Systems drone launcher demo, Estonia (illustrative), Nov 2026 · Threod Systems'],nv1:['foot/v45/nv1.mp4','Narva border crossing, Estonia, 30 Nov 2026 · AP'],nv4:['foot/v45/nv4.mp4','Narva border crossing, Estonia, 30 Nov 2026 · AP'],tu1:['foot/v45/tu1.mp4','Prime Minister Donald Tusk on sabotage, Warsaw, 3 Nov 2026 · Chancellery of the Prime Minister of Poland'],tu2:['foot/v45/tu2.mp4','Prime Minister Donald Tusk on sabotage, Warsaw, 3 Nov 2026 · Chancellery of the Prime Minister of Poland'],tu3:['foot/v45/tu3.mp4','Prime Minister Donald Tusk on sabotage, Warsaw, 3 Nov 2026 · Chancellery of the Prime Minister of Poland'],vr1:['foot/v45/vr1.mp4','Vrbetice ammunition depot explosion, Czech Republic (archive), Dec 2014 · natocvideo.cz'],vr3:['foot/v45/vr3.mp4','Vrbetice ammunition depot explosion, Czech Republic (archive), Dec 2014 · natocvideo.cz'],vr2:['foot/v45/vr2.mp4','Vrbetice ammunition depot explosion, Czech Republic (archive), Dec 2014 · natocvideo.cz'],ks1:['foot/v45/ks1.mp4','Sloboda ammunition factory, Cacak, Serbia (illustrative), Oct 2026 · Serbian Ministry of Defence'],ks6:['foot/v45/ks6.mp4','Sloboda ammunition factory, Cacak, Serbia (illustrative), Oct 2026 · Serbian Ministry of Defence'],ks2:['foot/v45/ks2.mp4','Sloboda ammunition factory, Cacak, Serbia (illustrative), Oct 2026 · Serbian Ministry of Defence'],dx4:['foot/v45/dx4.mp4','Smoke over Baric and the Sava valley, 12 Dec 2026 · drone video, Milovan Miletic'],pr1:['foot/v45/pr1.mp4','Student-led protest, New Belgrade (archive), 15 Mar 2025 · drone video, Beli Bombarder'],pr4:['foot/v45/pr4.mp4','Student-led protest, New Belgrade (archive), 15 Mar 2025 · drone video, Beli Bombarder'],vu1:['foot/v45/vu1.mp4','Aleksandar Vucic concedes defeat, Belgrade, 25 Oct 2026 · SNS'],vu2:['foot/v45/vu2.mp4','Aleksandar Vucic concedes defeat, Belgrade, 25 Oct 2026 · SNS'],ce1:['foot/v45/ce1.mp4','Celebrations in Belgrade after the vote, 25 Oct 2026 · Insajder'],fl2:['foot/v45/fl2.mp4','Flags at half-mast, Belgrade, 13 Dec 2026 · Blic'],fl7:['foot/v45/fl7.mp4','Flags at half-mast, Belgrade, 13 Dec 2026 · Blic'],kr5:['foot/v45/kr5.mp4','Krusik shell factory, Valjevo, Serbia (illustrative), Sep 2026 · Serbian Ministry of Defence'],ms8:['foot/v45/ms8.mp4','Munitions storage in Europe (illustrative), 2025 · DVIDS'],mh5:['foot/v45/mh5.mp4','Munitions hub, Ramstein, Germany (illustrative), 2025 · DVIDS'],mh7:['foot/v45/mh7.mp4','Munitions hub, Ramstein, Germany (illustrative), 2025 · DVIDS'],ce3:['foot/v45/ce3.mp4','Celebrations in Belgrade after the vote, 25 Oct 2026 · Insajder'],ms6:['foot/v45/ms6.mp4','Munitions storage in Europe (illustrative), 2025 · DVIDS'],ks3:['foot/v45/ks3.mp4','Sloboda ammunition factory, Cacak, Serbia (illustrative), Oct 2026 · Serbian Ministry of Defence'],ms7:['foot/v45/ms7.mp4','Munitions storage in Europe (illustrative), 2025 · DVIDS'],ms2:['foot/v45/ms2.mp4','Munitions storage in Europe (illustrative), 2025 · DVIDS'],ms9:['foot/v45/ms9.mp4','Munitions storage in Europe (illustrative), 2025 · DVIDS'],ua7:['foot/v45/ua7.mp4','Ukrainian artillery firing (illustrative), Sep 2026 · 26th Artillery Brigade, Armed Forces of Ukraine'],mh9:['foot/v45/mh9.mp4','Munitions hub, Ramstein, Germany (illustrative), 2025 · DVIDS'],dr3:['foot/v45/dr3.mp4','Smoke over Baric at dawn, 12 Dec 2026 · drone video, Milovan Miletic'],dr7:['foot/v45/dr7.mp4','Smoke over Baric at dawn, 12 Dec 2026 · drone video, Milovan Miletic'],dx5:['foot/v45/dx5.mp4','Smoke over Baric and the Sava valley, 12 Dec 2026 · drone video, Milovan Miletic'],dx8:['foot/v45/dx8.mp4','Smoke over Baric and the Sava valley, 12 Dec 2026 · drone video, Milovan Miletic'],pp8:['foot/v45/pp8.mp4','Polish territorial defence soldiers on patrol (illustrative), 2026 · Polish Armed Forces'],ua6:['foot/v45/ua6.mp4','Ukrainian artillery firing (illustrative), Sep 2026 · 26th Artillery Brigade, Armed Forces of Ukraine'],sh7:['foot/v45/sh7.mp4','Defence production in NATO countries (illustrative), 2026 · NATO'],bz7:['foot/v45/bz7.mp4','Bydgoszcz, Poland (archive), 2020 · City of Bydgoszcz'],mh2:['foot/v45/mh2.mp4','Munitions hub, Ramstein, Germany (illustrative), 2025 · DVIDS'],mh3:['foot/v45/mh3.mp4','Munitions hub, Ramstein, Germany (illustrative), 2025 · DVIDS'],sh2:['foot/v45/sh2.mp4','Defence production in NATO countries (illustrative), 2026 · NATO'],sh5:['foot/v45/sh5.mp4','Defence production in NATO countries (illustrative), 2026 · NATO'],nc3:['foot/v45/nc3.mp4','Nitro-Chem TNT plant, Bydgoszcz, Poland (archive), 2020 · PGZ'],nc5:['foot/v45/nc5.mp4','Nitro-Chem TNT plant, Bydgoszcz, Poland (archive), 2020 · PGZ'],nc4:['foot/v45/nc4.mp4','Nitro-Chem TNT plant, Bydgoszcz, Poland (archive), 2020 · PGZ'],nc11:['foot/v45/nc11.mp4','Nitro-Chem TNT plant, Bydgoszcz, Poland (archive), 2020 · PGZ'],nc6:['foot/v45/nc6.mp4','Nitro-Chem TNT plant, Bydgoszcz, Poland (archive), 2020 · PGZ'],sh6:['foot/v45/sh6.mp4','Defence production in NATO countries (illustrative), 2026 · NATO'],sh10:['foot/v45/sh10.mp4','Defence production in NATO countries (illustrative), 2026 · NATO'],pp3:['foot/v45/pp3.mp4','Polish territorial defence soldiers on patrol (illustrative), 2026 · Polish Armed Forces'],pp6:['foot/v45/pp6.mp4','Polish territorial defence soldiers on patrol (illustrative), 2026 · Polish Armed Forces'],pa2:['foot/v45/pa2.mp4','Polish air defence on exercise (illustrative), 2023 · Polish Armed Forces'],pa6:['foot/v45/pa6.mp4','Polish air defence on exercise (illustrative), 2023 · Polish Armed Forces'],nc7:['foot/v45/nc7.mp4','Nitro-Chem TNT plant, Bydgoszcz, Poland (archive), 2020 · PGZ'],bz2:['foot/v45/bz2.mp4','Bydgoszcz, Poland (archive), 2020 · City of Bydgoszcz'],pp9:['foot/v45/pp9.mp4','Polish territorial defence soldiers on patrol (illustrative), 2026 · Polish Armed Forces'],pp7:['foot/v45/pp7.mp4','Polish territorial defence soldiers on patrol (illustrative), 2026 · Polish Armed Forces'],ng3:['foot/v45/ng3.mp4','Nitro-Chem plant, Bydgoszcz (archive), Mar 2026 · PGZ'],bz5:['foot/v45/bz5.mp4','Bydgoszcz, Poland (archive), 2020 · City of Bydgoszcz'],bz4:['foot/v45/bz4.mp4','Bydgoszcz, Poland (archive), 2020 · City of Bydgoszcz'],ca2:['foot/v45/ca2.mp4','Counter-drone system on test (illustrative), 2022 · ZMT'],bz6:['foot/v45/bz6.mp4','Bydgoszcz, Poland (archive), 2020 · City of Bydgoszcz'],bz8:['foot/v45/bz8.mp4','Bydgoszcz, Poland (archive), 2020 · City of Bydgoszcz'],bz9:['foot/v45/bz9.mp4','Bydgoszcz, Poland (archive), 2020 · City of Bydgoszcz'],pa4:['foot/v45/pa4.mp4','Polish air defence on exercise (illustrative), 2023 · Polish Armed Forces'],pa9:['foot/v45/pa9.mp4','Polish air defence on exercise (illustrative), 2023 · Polish Armed Forces'],ca1:['foot/v45/ca1.mp4','Counter-drone system on test (illustrative), 2022 · ZMT'],pa8:['foot/v45/pa8.mp4','Polish air defence on exercise (illustrative), 2023 · Polish Armed Forces'],mh6:['foot/v45/mh6.mp4','Munitions hub, Ramstein, Germany (illustrative), 2025 · DVIDS'],ca3:['foot/v45/ca3.mp4','Counter-drone system on test (illustrative), 2022 · ZMT'],mh8:['foot/v45/mh8.mp4','Munitions hub, Ramstein, Germany (illustrative), 2025 · DVIDS'],dw9:['foot/v45/dw9.mp4','Dawn after the blast, Baric, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],dw6:['foot/v45/dw6.mp4','Dawn after the blast, Baric, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],dw7:['foot/v45/dw7.mp4','Dawn after the blast, Baric, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],dw4:['foot/v45/dw4.mp4','Dawn after the blast, Baric, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],dw3:['foot/v45/dw3.mp4','Dawn after the blast, Baric, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],rt2:['foot/v45/rt2.mp4','Rescuers search the blast area, Baric, 16 Dec 2026 · Serbian Interior Ministry (MUP)'],rt5:['foot/v45/rt5.mp4','Rescuers search the blast area, Baric, 16 Dec 2026 · Serbian Interior Ministry (MUP)'],dw11:['foot/v45/dw11.mp4','Dawn after the blast, Baric, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],dw2:['foot/v45/dw2.mp4','Dawn after the blast, Baric, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],rh7:['foot/v45/rh7.mp4','Rescuers search damaged houses, Baric, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],rh8:['foot/v45/rh8.mp4','Rescuers search damaged houses, Baric, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],rh9:['foot/v45/rh9.mp4','Rescuers search damaged houses, Baric, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],fl6:['foot/v45/fl6.mp4','Flags at half-mast, Belgrade, 13 Dec 2026 · Blic'],fl9:['foot/v45/fl9.mp4','Flags at half-mast, Belgrade, 13 Dec 2026 · Blic'],fl4:['foot/v45/fl4.mp4','Flags at half-mast, Belgrade, 13 Dec 2026 · Blic'],dw8:['foot/v45/dw8.mp4','Dawn after the blast, Baric, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],fl8:['foot/v45/fl8.mp4','Flags at half-mast, Belgrade, 13 Dec 2026 · Blic'],rh4:['foot/v45/rh4.mp4','Rescuers search damaged houses, Baric, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],ce2:['foot/v45/ce2.mp4','Celebrations in Belgrade after the vote, 25 Oct 2026 · Insajder'],rt7:['foot/v45/rt7.mp4','Rescuers search the blast area, Baric, 16 Dec 2026 · Serbian Interior Ministry (MUP)'],dx9:['foot/v45/dx9.mp4','Smoke over Baric and the Sava valley, 12 Dec 2026 · drone video, Milovan Miletic'],dl5:['foot/v45/dl5.mp4','Baric and the Sava river after the blast, 12 Dec 2026 · drone video, vlad089dronpro'],rt3:['foot/v45/rt3.mp4','Rescuers search the blast area, Baric, 16 Dec 2026 · Serbian Interior Ministry (MUP)'],dw12:['foot/v45/dw12.mp4','Dawn after the blast, Baric, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],rh10:['foot/v45/rh10.mp4','Rescuers search damaged houses, Baric, 15 Dec 2026 · Serbian Interior Ministry (MUP)'],dr4:['foot/v45/dr4.mp4','Smoke over Baric at dawn, 12 Dec 2026 · drone video, Milovan Miletic']});
B('Serbia\'s TNT Factory Blew Up','dc5',0.1,(t,l,s)=>{dim(.08);});
B('Now Europe Has Just One Left, In Poland','nc1',0.1,(t,l,s)=>{dim(.08);});
B('left in poland','nc10',0.1,(t,l,s)=>{dim(.08);});
S('Just before four in the morning on Saturday, December twelfth,',[20.4,44.7,5.6,8.6],(t,l,s)=>{rs(t,s.t0+.2,{flag:'flag_rs',fa:.4});pin9(P9.bel,'BELGRADE',t,s.t0+1.2,'#ffffff',{dy:-50});baric(t,s.t0+2.0,{lab:'BARIC',dy:56});if(t>s.t0+2.6)tagLbl('12 DEC 2026 · 03:40 LOCAL TIME',W/2,H-150,YL,A(t,s.t0+2.6,.3));},{sx:[[0,'whoosh_long',-20]]});
B('the ground shook across the outskirts of Belgrade.','fb2',0.1,(t,l,s)=>{dim(.08);});
B('Not from an earthquake','fb6',0.1,(t,l,s)=>{dim(.08);});
B('Prva Iskra, one of the last plants in Europe','fb4',0.1,(t,l,s)=>{dim(.08);});
B('plants in europe','fb3',0.1,(t,l,s)=>{dim(.08);});
B('went up in','fb5',0.1,(t,l,s)=>{dim(.08);});
S('so powerful that seismographs recorded it',[20.3,44.72,8.6,9.2],(t,l,s)=>{shock(P9.bar,t,s.t0+.2);baric(t,s.t0,{lab:'PRVA ISKRA',dy:62});pin9(P9.bel,'BELGRADE',t,s.t0+.6,'#ffffff',{dy:-50});if(t>s.t0+1.2)tagLbl('BLAST RECORDED AS A MAGNITUDE 2.8 TREMOR',W/2,H-150,YL,A(t,s.t0+1.2,.3));});
B('By sunrise, the town of Baric looked like a war zone.','dw1',0.1,(t,l,s)=>{dim(.08);});
B('baric looked like','dw10',0.1,(t,l,s)=>{dim(.08);});
B('Fourteen people are dead, including a firefighter.','nb3',0.1,(t,l,s)=>{dim(.08);});
B('including a firefighter','nb10',0.1,(t,l,s)=>{dim(.08);});
B('More than seventeen hundred are injured.','rh1',0.1,(t,l,s)=>{dim(.08);});
B('Six thousand residents were forced from their homes','dv1',0.1,(t,l,s)=>{dim(.08);});
B('were forced from','dv5',0.1,(t,l,s)=>{dim(.08);});
B('and Serbia\'s emergency officials now say','dg1',0.1,(t,l,s)=>{dim(.08);});
B('most of those','dg7',0.1,(t,l,s)=>{dim(.08);});
B('And Serbia\'s government is refusing to rule out sabotage.','pc3',0.1,(t,l,s)=>{dim(.08);});
B('to rule out','pc4',0.1,(t,l,s)=>{dim(.08);});
S('Four days before the blast, Serbian prosecutors',[27.0,50.5,4.2,4.6],(t,l,s)=>{ru(t,s.t0);rs(t,s.t0+.2,{fa:.45,flag:'flag_rs'});pin9(P9.sub,'SUBOTICA',t,s.t0+.6,YL,{dy:56});neon([P9.mos,[30.5,52],[24,48.6],P9.sub,[16.5,48.2],[13.4,52.5]],t,s.t0+1,2.4,RUC,{w:5,dash:[14,9]});if(t>s.t0+2.6)tagLbl('RUSSIA → SERBIA → EU · EXPLOSIVES + DRONES (INDICTMENT)',W/2,H-150,YL,A(t,s.t0+2.6,.3));});
B('into the european union but','rh6',0.1,(t,l,s)=>{dim(.08);});
B('But the biggest consequence of that night','dr1',0.1,(t,l,s)=>{dim(.08);});
B('in serbia at','dr9',0.1,(t,l,s)=>{dim(.08);});
B('According to the Wall Street Journal','dx1',0.1,(t,l,s)=>{dim(.08);});
B('prva iskra out','dx7',0.1,(t,l,s)=>{dim(.08);});
S('there is now only one major TNT factory left in Europe',[19.0,49.0,5.0,5.5],(t,l,s)=>{rs(t,s.t0,{fa:.4,col:GR});xmark(P9.bar,t,s.t0+.4,30);pin9(P9.bar,'PRVA ISKRA · OUT',t,s.t0+.6,GR,{dy:56});pl(t,s.t0+1.2,{flag:'flag_pl'});nitro(t,s.t0+1.8,{lab:'NITRO-CHEM'});if(t>s.t0+2.6)tagLbl('EUROPE\'S LAST MAJOR TNT PLANT OUTSIDE RUSSIA · WSJ',W/2,H-150,YL,A(t,s.t0+2.6,.3));});
B('It sits in the Polish city of Bydgoszcz.','bz3',0.1,(t,l,s)=>{dim(.08);});
B('And Poland\'s defense minister just admitted','pa1',0.1,(t,l,s)=>{dim(.08);});
B('like it are','pa7',0.1,(t,l,s)=>{dim(.08);});
B('By the end of this video','dl6',0.1,(t,l,s)=>{dim(.08);});
B('really happened inside','dl3',0.1,(t,l,s)=>{dim(.08);});
B('before the first','dl2',0.1,(t,l,s)=>{dim(.08);});
B('and why investigators are treating it like a crime scene.','rt4',0.1,(t,l,s)=>{dim(.08);});
B('it like a','rt6',0.1,(t,l,s)=>{dim(.08);});
B('You\'ll know why Moscow had both a motive','mh4',0.1,(t,l,s)=>{dim(.08);});
B('a window to','mh10',0.1,(t,l,s)=>{dim(.08);});
B('and the warning Russia issued','ms1',0.1,(t,l,s)=>{dim(.08);});
B('factories just ten','ms5',0.1,(t,l,s)=>{dim(.08);});
B('And you\'ll know why one factory in Poland','nc12',0.1,(t,l,s)=>{dim(.08);});
B('is now carrying','nc8',0.1,(t,l,s)=>{dim(.08);});
B('entire artillery supply','nc9',0.1,(t,l,s)=>{dim(.08);});
B('and what Warsaw is doing to protect it.','pp4',0.1,(t,l,s)=>{dim(.08);});
B('To be clear from the start:','dx2',0.1,(t,l,s)=>{dim(.08);});
B('proven that russia','dx6',0.1,(t,l,s)=>{dim(.08);});
B('Moscow rejects every accusation','dg2',0.1,(t,l,s)=>{dim(.08);});
B('europe as anti','dg4',0.1,(t,l,s)=>{dim(.08);});
B('So let\'s look at exactly what is known.','dr2',0.1,(t,l,s)=>{dim(.08);});
B('Let\'s start inside the factory.','pi1',0.1,(t,l,s)=>{dim(.08);tag('1 · THE BLAST',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('Prva Iskra was founded in nineteen thirty-eight',[20.36,44.74,8.7,9.2],(t,l,s)=>{baric(t,s.t0+.2,{dy:62});pin9(P9.bel,'BELGRADE',t,s.t0+.7,'#ffffff',{dy:-50});ruler(P9.bar,P9.bel,'≈25 KM',t,s.t0+1.2,YL);if(t>s.t0+2)tagLbl('FOUNDED 1938 · SERBIA\'S DEFENSE INDUSTRY',W/2,H-150,YL,A(t,s.t0+2,.3));});
B('It makes TNT and the high explosives','pi5',0.1,(t,l,s)=>{dim(.08);});
B('explosives used in','pi4',0.1,(t,l,s)=>{dim(.08);});
S('and it exports to the United States',[12,42,3.0,3.3],(t,l,s)=>{rs(t,s.t0,{fa:.6,flag:'flag_rs'});const o=P9.bar;[[P9.usa,'UNITED STATES'],[[10,50],'EU COUNTRIES'],[P9.isr,'ISRAEL'],[P9.mke,'TURKEY']].forEach(([p,n],i)=>{neon([o,p],t,s.t0+.4+i*.5,1.2,YL,{w:4,dash:[12,9]});pin9(p,n,t,s.t0+1.4+i*.5,YL,{dy:-48});});});
B('The trouble began in a building where explosives were stored.','dg3',0.1,(t,l,s)=>{dim(.08);});
B('explosives were stored','dg5',0.1,(t,l,s)=>{dim(.08);});
B('Then came the first explosion','nb7',0.1,(t,l,s)=>{dim(.08);});
B('after it a','nb2',0.1,(t,l,s)=>{dim(.08);});
B('spread through the','dw5',0.1,(t,l,s)=>{dim(.08);});
B('One of the firefighters who rushed to the scene was killed.','nb5',0.1,(t,l,s)=>{dim(.08);});
B('scene was killed','nb12',0.1,(t,l,s)=>{dim(.08);});
S('Smaller detonations were still going off',[20.27,44.66,9.0,9.4],(t,l,s)=>{shock(P9.bar,t,s.t0);pin9(P9.bar,'PRVA ISKRA',t,s.t0+.2,RUC,{dy:-60});if(t>s.t0+1)tagLbl('14 DEAD · 1,700+ INJURED · 6,000 EVACUATED',W/2,H-150,YL,A(t,s.t0+1,.3));});
S('Serbia\'s health minister said',[30,50,4,4],(t,l,s)=>stmt('img_ss_aj',null,null,'','',t,s,C.amber,{src:'Al Jazeera · 12 Dec 2026'}));
B('more than seventeen hundred in a single morning.','bq2',0.1,(t,l,s)=>{dim(.08);});
B('a single morning','bq3',0.1,(t,l,s)=>{dim(.08);});
B('Now pause and think about that.','dl9',0.1,(t,l,s)=>{dim(.08);});
B('A plant this dangerous is built around one rule:','pi6',0.1,(t,l,s)=>{dim(.08);});
B('around one rule','pi7',0.1,(t,l,s)=>{dim(.08);});
B('fire must never reach the stored explosives.','pi3',0.1,(t,l,s)=>{dim(.08);});
B('stored explosives so','pi2',0.1,(t,l,s)=>{dim(.08);});
B('So how did it reach the part of the plant','dg8',0.1,(t,l,s)=>{dim(.08);});
B('the most explosives','dg9',0.1,(t,l,s)=>{dim(.08);});
B('That is exactly what Serbia wants to know.','rt1',0.1,(t,l,s)=>{dim(.08);});
B('Acting President Aleksandar Cupic','cu1',0.1,(t,l,s)=>{dim(.08);});
B('called an emergency','cu3',0.1,(t,l,s)=>{dim(.08);});
B('the national security','cu2',0.1,(t,l,s)=>{dim(.08);});
B('Afterwards, he ordered tighter security','pd1',0.1,(t,l,s)=>{dim(.08);});
B('military and defense','pd4',0.1,(t,l,s)=>{dim(.08);});
B('the country and','pd3',0.1,(t,l,s)=>{dim(.08);});
B('"It is certain that no cause is rejected outright."','fl10',0.1,(t,l,s)=>{dim(.08);});
B('rejected outright and','rt8',0.1,(t,l,s)=>{dim(.08);});
B('And here is the detail','dl11',0.1,(t,l,s)=>{dim(.08);});
B('seriously belgrade is','dl8',0.1,(t,l,s)=>{dim(.08);});
S('The investigation was not handed to local police.',[20.4,44.75,8.6,9.1],(t,l,s)=>{pin9(P9.bel,'BELGRADE · ORGANIZED CRIME PROSECUTOR',t,s.t0+.3,YL,{dy:-56});baric(t,s.t0+.8,{lab:'',R:26});neon([P9.bel,P9.bar],t,s.t0+1.2,1,YL,{w:4,dash:[12,9]});});
B('According to Defense Minister Bratislav Gasic','gs1',0.1,(t,l,s)=>{dim(.08);});
B('gasic it is','gs2',0.1,(t,l,s)=>{dim(.08);});
B('organized crime prosecutors','dv3',0.1,(t,l,s)=>{dim(.08);});
B('the same office that handles smuggling networks','pd5',0.1,(t,l,s)=>{dim(.08);});
B('and foreign linked','pd2',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the first answer.','dx3',0.1,(t,l,s)=>{dim(.08);chip('ANSWER 1',0,330,t,s.t0+0.4,C.amber);});
B('Serbia lost one of Europe\'s last TNT plants','dg6',0.1,(t,l,s)=>{dim(.08);});
B('plants in a','fm1',0.1,(t,l,s)=>{dim(.08);});
B('where the explosives','nb4',0.1,(t,l,s)=>{dim(.08);});
B('and the government has put its organized crime prosecutors in charge','rh2',0.1,(t,l,s)=>{dim(.08);});
B('prosecutors in charge','rh5',0.1,(t,l,s)=>{dim(.08);});
B('sabotage is still','rh3',0.1,(t,l,s)=>{dim(.08);});
B('And if you\'re wondering why Serbia\'s government','dl4',0.1,(t,l,s)=>{dim(.08);tag('2 · THE RUSSIA QUESTION',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('government won\'t rule','dl10',0.1,(t,l,s)=>{dim(.08);});
B('look at what','dl7',0.1,(t,l,s)=>{dim(.08);});
B('just four days','dl12',0.1,(t,l,s)=>{dim(.08);});
S('On December eighth, prosecutors in the northern city of Subotica',[21.5,47.2,6.0,6.6],(t,l,s)=>{rs(t,s.t0,{fa:.45,flag:'flag_rs'});liftId(HU_,t,s.t0+.2,NB,{h:5,fa:.3,lw:2});pin9(P9.sub,'SUBOTICA',t,s.t0+.6,YL,{dy:-52});pin9(P9.bel,'BELGRADE',t,s.t0+.9,'#ffffff',{dy:52});ruler(P9.sub,[19.7,46.6],'',t,s.t0+1.4,YL);if(t>s.t0+1.8)tagLbl('7 CHARGED · 8 DEC 2026',W/2,H-150,YL,A(t,s.t0+1.8,.3));});
S('from Russia, through Serbia, into European Union countries',[25.0,50.0,4.0,4.4],(t,l,s)=>{ru(t,s.t0);rs(t,s.t0,{fa:.45});const R0=[P9.mos,[30.5,52],[24,48.6],P9.sub];neon(R0,t,s.t0+.2,1.6,RUC,{w:5,dash:[14,9]});[[[16.4,48.2]],[[13.4,52.5]],[[2.35,48.86]]].forEach(([p],i)=>neon([P9.sub,p],t,s.t0+1.8+i*.3,1,RUC,{w:4,dash:[12,9]}));icon3('flagw_drone',[24,48.6],70,t,s.t0+1);if(t>s.t0+2.4)tagLbl('DEC 2025 – OCT 2026 · ACCORDING TO THE INDICTMENT',W/2,H-150,YL,A(t,s.t0+2.4,.3));});
B('According to the indictment','ms3',0.1,(t,l,s)=>{dim(.08);});
B('december last year','ms4',0.1,(t,l,s)=>{dim(.08);});
B('Two suspects were arrested back in June.','ub2',0.1,(t,l,s)=>{dim(.08);});
B('june one is','nv2',0.1,(t,l,s)=>{dim(.08);});
B('Then there is what Moscow has said out loud.','mh1',0.1,(t,l,s)=>{dim(.08);});
B('On September thirtieth','zk1',0.1,(t,l,s)=>{dim(.08);});
B('spokeswoman maria zakharova','zk3',0.1,(t,l,s)=>{dim(.08);});
S('"Weapons factories in European countries',[15,50,4.3,4.6],(t,l,s)=>{ru(t,s.t0);[[P9.byd],[P9.bar],[[10.2,51.0]],[[2.3,47.0]],[[14.2,57.8]],[[24.8,59.0]],[[17.9,49.6]],[[12.0,42.5]],[[23.6,42.2]]].forEach(([p],i)=>{icon3('flagw_factory',p,54,t,s.t0+.3+i*.18);ping(p,t,s.t0+.6+i*.18,RUC,30);});if(t>s.t0+2.2)tagLbl('"POTENTIAL MILITARY TARGETS" · ZAKHAROVA, 30 SEP 2026',W/2,H-150,YL,A(t,s.t0+2.2,.3));});
B('Does Prva Iskra fit that description?','th1',0.1,(t,l,s)=>{dim(.08);});
B('Serbia officially suspended ammunition exports','kr2',0.1,(t,l,s)=>{dim(.08);});
B('exports in june','kr3',0.1,(t,l,s)=>{dim(.08);});
B('under pressure from','kr4',0.1,(t,l,s)=>{dim(.08);});
S('But Serbian-made shells have kept reaching Ukraine',[25.0,47.0,4.6,5.0],(t,l,s)=>{rs(t,s.t0,{fa:.5,flag:'flag_rs'});liftId(UA_,t,s.t0+.3,NB,{h:6,fa:.45,lw:2});neon([P9.bar,[18.5,47.5],[23.0,50.0],P9.kyv],t,s.t0+.8,1.8,YL,{w:5,dash:[14,9]});pin9([18.5,47.5],'THIRD COUNTRIES',t,s.t0+1.4,YL,{dy:-50});if(t>s.t0+2.6)tagLbl('SERBIAN SHELLS → UKRAINE VIA THIRD COUNTRIES',W/2,H-150,YL,A(t,s.t0+2.6,.3));});
B('and Russia\'s foreign intelligence service','ua1',0.1,(t,l,s)=>{dim(.08);});
B('publicly accused serbian','ua3',0.1,(t,l,s)=>{dim(.08);});
B('of exactly that','ua5',0.1,(t,l,s)=>{dim(.08);});
S('And this blast comes in the middle of a pattern.',[21.5,50.5,4.3,4.6],(t,l,s)=>{ru(t,s.t0,{fa:.3});[[P9.tal,'ESTONIA · 2026',RUC],[P9.ozr,'POLAND · 2026',RUC],[P9.vrb,'CZECHIA · 2014',RUC],[P9.emc,'BULGARIA · 2026',GR],[P9.bar,'SERBIA · DEC 2026',YL]].forEach(([p,n,c],i)=>{ping(p,t,s.t0+.3+i*.35,c,30);pin9(p,n,t,s.t0+.4+i*.35,c,{dy:[-50,-50,52,52,-50][i]});});});
B('In Estonia, authorities blamed','th3',0.1,(t,l,s)=>{dim(.08);});
B('military intelligence for','th2',0.1,(t,l,s)=>{dim(.08);});
B('a drone maker','th4',0.1,(t,l,s)=>{dim(.08);});
B('and Estonia shut its road border crossings','nv1',0.1,(t,l,s)=>{dim(.08);});
B('russia in response','nv4',0.1,(t,l,s)=>{dim(.08);});
B('In Poland, Prime Minister Donald Tusk','tu1',0.1,(t,l,s)=>{dim(.08);});
B('a fire at','tu2',0.1,(t,l,s)=>{dim(.08);});
B('sabotage with russian','tu3',0.1,(t,l,s)=>{dim(.08);});
B('And back in twenty fourteen','vr1',0.1,(t,l,s)=>{dim(.08);});
B('depots exploded in','vr3',0.1,(t,l,s)=>{dim(.08);});
B('republic killing two','vr2',0.1,(t,l,s)=>{dim(.08);});
S('It took the Czech government seven years',[16.6,49.6,7.0,7.5],(t,l,s)=>{liftId(CZ_,t,s.t0,NB,{h:6,fa:.45,lw:2,flag:'flag_cz'});pin9(P9.vrb,'VRBETICE · 2014',t,s.t0+.3,RUC,{dy:-52});if(t>s.t0+1.2)tagLbl('BLAMED ON RUSSIAN MILITARY INTELLIGENCE · 2021',W/2,H-150,YL,A(t,s.t0+1.2,.3));});
B('To be fair, not every incident fits.','ks1',0.1,(t,l,s)=>{dim(.08);});
B('every incident fits','ks6',0.1,(t,l,s)=>{dim(.08);});
S('In Bulgaria, authorities ruled out Russian involvement',[24.5,42.8,6.6,7.0],(t,l,s)=>{liftId(BG_,t,s.t0,GR,{h:6,fa:.45,lw:2,flag:'flag_bg'});pin9(P9.emc,'ARMS PLANT FIRE · AUG 2026',t,s.t0+.3,GR,{dy:-52});if(t>s.t0+1.2)tagLbl('RUSSIAN INVOLVEMENT RULED OUT',W/2,H-150,'#9aa4b2',A(t,s.t0+1.2,.3));});
B('Accidents do happen in this industry.','ks2',0.1,(t,l,s)=>{dim(.08);});
B('But here is the twist.','dx4',0.1,(t,l,s)=>{dim(.08);});
S('Serbia itself is changing sides.',[20.0,48.5,4.3,4.7],(t,l,s)=>{ru(t,s.t0,{fa:.35});rs(t,s.t0+.2,{flag:'flag_rs',fa:.55,col:YL});neon([P9.bel,[17,47.5],[12,49]],t,s.t0+1,1.4,NB,{w:6});pin9([12,49],'EUROPEAN UNION',t,s.t0+1.8,NB,{dy:-50});pin9(P9.mos,'MOSCOW',t,s.t0+.6,RUC,{dy:-50});});
B('After two years of street protests','pr1',0.1,(t,l,s)=>{dim(.08);});
B('aleksandar vucic the','pr4',0.1,(t,l,s)=>{dim(.08);});
B('the leader who kept Serbia close to Moscow','vu1',0.1,(t,l,s)=>{dim(.08);});
B('moscow for fourteen','vu2',0.1,(t,l,s)=>{dim(.08);});
B('lost power at the ballot box in October.','ce1',0.1,(t,l,s)=>{dim(.08);});
B('Serbia\'s politics are now shifting away from Moscow.','fl2',0.1,(t,l,s)=>{dim(.08);});
B('away from moscow','fl7',0.1,(t,l,s)=>{dim(.08);});
B('If anyone wanted to damage Serbia\'s arms industry','kr5',0.1,(t,l,s)=>{dim(.08);});
B('arms industry before','ms8',0.1,(t,l,s)=>{dim(.08);});
B('the window was','mh5',0.1,(t,l,s)=>{dim(.08);});
B('If you want to know the moment this investigation names a cause','mh7',0.1,(t,l,s)=>{dim(.08);chip('SUBSCRIBE · NORTHBOUND',0,330,t,s.t0+0.4,C.amber);});
B('a cause subscribe','ce3',0.1,(t,l,s)=>{dim(.08);});
B('we\'ll cover it','ms6',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the second answer.','ks3',0.1,(t,l,s)=>{dim(.08);chip('ANSWER 2',0,330,t,s.t0+0.4,C.amber);});
B('Russia has publicly called European arms factories targets','ms7',0.1,(t,l,s)=>{dim(.08);});
B('targets serbian prosecutors','ms2',0.1,(t,l,s)=>{dim(.08);});
B('just exposed a','ms9',0.1,(t,l,s)=>{dim(.08);});
B('through their own','ua7',0.1,(t,l,s)=>{dim(.08);});
B('are moving away','mh9',0.1,(t,l,s)=>{dim(.08);});
B('None of that proves sabotage','dr3',0.1,(t,l,s)=>{dim(.08);});
B('one in belgrade','dr7',0.1,(t,l,s)=>{dim(.08);});
B('And whoever or whatever caused that blast','dx5',0.1,(t,l,s)=>{dim(.08);tag('3 · POLAND\'S LAST PLANT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('the damage doesn\'t','dx8',0.1,(t,l,s)=>{dim(.08);});
B('Because of what that factory made.','pp8',0.1,(t,l,s)=>{dim(.08);});
B('TNT is the filler inside the artillery shells','ua6',0.1,(t,l,s)=>{dim(.08);});
B('artillery shells that','sh7',0.1,(t,l,s)=>{dim(.08);});
B('are firing and','bz7',0.1,(t,l,s)=>{dim(.08);});
B('And Europe makes far less of it than it needs.','mh2',0.1,(t,l,s)=>{dim(.08);});
B('of it than','mh3',0.1,(t,l,s)=>{dim(.08);});
B('According to Joakim Sjoblom','sh2',0.1,(t,l,s)=>{dim(.08);});
B('swedish explosives company','sh5',0.1,(t,l,s)=>{dim(.08);});
S('Europe needs around thirty thousand tons',[14,50,4.2,4.3],(t,l,s)=>{bars9([['EUROPE NEEDS',30000,NB]],t,s.t0+.2,W/2-240,H-200,{bw:220,hmax:300});if(t>s.t0+1)tagLbl('TNT · TONS PER YEAR · SWEBAL CEO',W/2,170,YL,A(t,s.t0+1,.3));});
S('Russia, by comparison, is estimated to produce',[40,55,3.4,3.5],(t,l,s)=>{ru(t,s.t0,{fa:.45});bars9([['EUROPE NEEDS',30000,NB],['RUSSIA MAKES',50000,RUC]],t,s.t0+.1,W/2-300,H-170,{bw:220,hmax:500});if(t>s.t0+1.2)tagLbl('TNT · TONS PER YEAR (ESTIMATES)',W/2,170,YL,A(t,s.t0+1.2,.3));});
S('Now the West\'s main supply runs through one place:',[18.6,52.6,6.0,7.0],(t,l,s)=>{pl(t,s.t0,{flag:'flag_pl'});nitro(t,s.t0+.6);pin9(P9.war,'WARSAW',t,s.t0+1.2,'#ffffff',{dy:52});if(t>s.t0+1.8)tagLbl('≈10,000 TONS OF TNT A YEAR · STATE-OWNED (PGZ)',W/2,H-150,YL,A(t,s.t0+1.8,.3));});
B('Nitro-Chem, in Bydgoszcz, Poland','nc3',0.1,(t,l,s)=>{dim(.08);});
B('poland owned by','nc5',0.1,(t,l,s)=>{dim(.08);});
B('Polish officials call it the biggest TNT producer','nc4',0.1,(t,l,s)=>{dim(.08);});
B('in europe and','nc11',0.1,(t,l,s)=>{dim(.08);});
B('about ten thousand','nc6',0.1,(t,l,s)=>{dim(.08);});
S('Turkey\'s state producer makes some too',[50,38,2.6,2.9],(t,l,s)=>{liftId(TR_,t,s.t0,YL,{h:6,fa:.45,lw:2,flag:'flag_tr'});pin9(P9.mke,'TURKEY · MKE',t,s.t0+.3,YL,{dy:-50});[[P9.ind,'INDIA'],[P9.vnm,'VIETNAM']].forEach(([p,n],i)=>{pin9(p,n,t,s.t0+1+i*.4,'#ffffff',{dy:-48});neon([p,[30,46],[15,50]],t,s.t0+1.4+i*.4,1.6,YL,{w:4,dash:[12,9]});});});
S('But with Prva Iskra gone',[19.0,48.8,4.9,5.4],(t,l,s)=>{rs(t,s.t0,{fa:.4,col:GR});xmark(P9.bar,t,s.t0+.2,30);pl(t,s.t0+.4,{flag:'flag_pl'});nitro(t,s.t0+.8,{lab:'NITRO-CHEM'});ruler(P9.bar,P9.byd,'',t,s.t0+1.2,YL);if(t>s.t0+2)tagLbl('ONLY MAJOR TNT PRODUCER IN EUROPE OUTSIDE RUSSIA · WSJ',W/2,H-150,YL,A(t,s.t0+2,.3));});
S('New plants are coming',[18,51,3.9,4.2],(t,l,s)=>{[[SE_,'flag_se'],[FI_,'flag_fi'],[GR_,'flag_gr']].forEach(([id,f],i)=>liftId(id,t,s.t0+.2+i*.4,NB,{h:6,fa:.45,lw:2,flag:f}));pin9(P9.nora,'SWEDEN · NORA',t,s.t0+.5,NB,{dy:-50});pin9([24.5,61.5],'FINLAND',t,s.t0+.9,NB,{dy:-50});pin9(P9.lav,'GREECE · LAVRIO · END-2027',t,s.t0+1.3,NB,{dy:-50});if(t>s.t0+2)tagLbl('NONE PRODUCING YET',W/2,H-150,YL,A(t,s.t0+2,.3));});
B('But the Greek plant isn\'t expected','sh6',0.1,(t,l,s)=>{dim(.08);});
B('end of twenty','sh10',0.1,(t,l,s)=>{dim(.08);});
B('of the new','pp3',0.1,(t,l,s)=>{dim(.08);});
B('So what is Poland doing about it?','pp6',0.1,(t,l,s)=>{dim(.08);});
B('On December fourteenth, Defense Minister','pa2',0.1,(t,l,s)=>{dim(.08);});
B('kosiniak kamysz said','pa6',0.1,(t,l,s)=>{dim(.08);});
B('"Every facility that manufactures explosives','nc7',0.1,(t,l,s)=>{dim(.08);});
B('ammunition must be','bz2',0.1,(t,l,s)=>{dim(.08);});
B('He said sites like these are the ones most at risk','pp9',0.1,(t,l,s)=>{dim(.08);});
B('at risk of','pp7',0.1,(t,l,s)=>{dim(.08);});
B('Poland\'s minister for state assets','ng3',0.1,(t,l,s)=>{dim(.08);});
B('balczun says new','bz5',0.1,(t,l,s)=>{dim(.08);});
B('for the state','bz4',0.1,(t,l,s)=>{dim(.08);});
B('The company itself won\'t discuss its security.','ca2',0.1,(t,l,s)=>{dim(.08);});
S('But near the plant in Bydgoszcz',[18.0,53.12,9.0,9.4],(t,l,s)=>{nitro(t,s.t0,{R:40,lab:'BYDGOSZCZ'});if(t>s.t0+1)tagLbl('NITRO-CHEM SITS ON THE EDGE OF THE CITY',W/2,H-150,YL,A(t,s.t0+1,.3));});
B('told local reporters they are worried','bz6',0.1,(t,l,s)=>{dim(.08);});
B('one said that if something exploded there','bz8',0.1,(t,l,s)=>{dim(.08);});
B('their whole neighborhood','bz9',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the third answer.','pa4',0.1,(t,l,s)=>{dim(.08);chip('ANSWER 3',0,330,t,s.t0+0.4,C.amber);});
B('One blast in Serbia has turned a single factory','pa9',0.1,(t,l,s)=>{dim(.08);});
B('factory in poland','ca1',0.1,(t,l,s)=>{dim(.08);});
B('important explosives plant','pa8',0.1,(t,l,s)=>{dim(.08);});
B('and Warsaw is now rewriting its security rules','mh6',0.1,(t,l,s)=>{dim(.08);});
B('rules to make','ca3',0.1,(t,l,s)=>{dim(.08);});
B('becomes the next','mh8',0.1,(t,l,s)=>{dim(.08);});
S('So let\'s close the loops.',[19.3,49.0,4.9,5.2],(t,l,s)=>{rs(t,s.t0,{fa:.4});pl(t,s.t0,{fa:.4});baric(t,s.t0+.2,{lab:'PRVA ISKRA'});nitro(t,s.t0+.5,{lab:'NITRO-CHEM',dy:56});neon([P9.bar,P9.byd],t,s.t0+.9,1.2,YL,{w:4,dash:[12,9]});},{sx:[[0,'whoosh_long',-20]]});
B('What happened inside Prva Iskra?','dw9',0.1,(t,l,s)=>{dim(.08);});
B('A blast in a building full of stored explosives','dw6',0.1,(t,l,s)=>{dim(.08);});
B('explosives set off','dw7',0.1,(t,l,s)=>{dim(.08);});
B('that killed fourteen','dw4',0.1,(t,l,s)=>{dim(.08);});
B('injured more than','dw3',0.1,(t,l,s)=>{dim(.08);});
B('and Serbia has put its organized crime prosecutors in charge','rt2',0.1,(t,l,s)=>{dim(.08);});
B('prosecutors in charge','rt5',0.1,(t,l,s)=>{dim(.08);});
B('Why is Russia under suspicion?','dw11',0.1,(t,l,s)=>{dim(.08);});
B('Because Moscow called European arms factories targets in September','dw2',0.1,(t,l,s)=>{dim(.08);});
B('targets in september','rh7',0.1,(t,l,s)=>{dim(.08);});
B('had just charged','rh8',0.1,(t,l,s)=>{dim(.08);});
B('moving russian explosives','rh9',0.1,(t,l,s)=>{dim(.08);});
B('and Serbia is turning west','fl6',0.1,(t,l,s)=>{dim(.08);});
B('though no evidence','fl9',0.1,(t,l,s)=>{dim(.08);});
B('russia to this','fl4',0.1,(t,l,s)=>{dim(.08);});
B('And why does Poland matter now?','dw8',0.1,(t,l,s)=>{dim(.08);});
B('Because Nitro-Chem in Bydgoszcz is the last major TNT plant','fl8',0.1,(t,l,s)=>{dim(.08);});
B('major tnt plant','rh4',0.1,(t,l,s)=>{dim(.08);});
B('russia and poland\'s','ce2',0.1,(t,l,s)=>{dim(.08);});
B('are the prime','rt7',0.1,(t,l,s)=>{dim(.08);});
B('So what happens next?','dx9',0.1,(t,l,s)=>{dim(.08);tag('4 · WHAT NEXT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Here\'s our assessment.','dl5',0.1,(t,l,s)=>{dim(.08);});
B('possibilities not predictions','rt3',0.1,(t,l,s)=>{dim(.08);});
B('Most likely:','dw12',0.1,(t,l,s)=>{dim(.08);});
B('months and europe','rh10',0.1,(t,l,s)=>{dim(.08);});
B('every explosives plant','pp8',0.1,(t,l,s)=>{dim(.08);});
B('with fences, guards and drone defenses','ca1',0.1,(t,l,s)=>{dim(.08);});
B('defenses while the','ca2',0.1,(t,l,s)=>{dim(.08);});
B('race to come','ca3',0.1,(t,l,s)=>{dim(.08);});
B('Possible:','fl7',0.1,(t,l,s)=>{dim(.08);});
B('of foul play','fl10',0.1,(t,l,s)=>{dim(.08);});
B('government uses it','fl9',0.1,(t,l,s)=>{dim(.08);});
B('european union and','fl4',0.1,(t,l,s)=>{dim(.08);});
B('The wildcard:','ua3',0.1,(t,l,s)=>{dim(.08);});
B('at a western','ua5',0.1,(t,l,s)=>{dim(.08);});
B('the new factories','ua7',0.1,(t,l,s)=>{dim(.08);});
B('ukraine short of','ua1',0.1,(t,l,s)=>{dim(.08);});
B('the worst possible','ua6',0.1,(t,l,s)=>{dim(.08);});
B('Three signals to watch.','dr4',0.1,(t,l,s)=>{dim(.08);});
B('One: the prosecutors\' first findings.','rt3',0.1,(t,l,s)=>{dim(.08);});
B('watch whether serbia\'s','rt6',0.1,(t,l,s)=>{dim(.08);});
B('announces arrests or','rt8',0.1,(t,l,s)=>{dim(.08);});
S('Two: Bydgoszcz.',[18.3,52.9,7.4,7.9],(t,l,s)=>{pl(t,s.t0,{flag:'flag_pl',fa:.4});nitro(t,s.t0+.2);});
B('Watch whether Poland deploys soldiers','pa4',0.1,(t,l,s)=>{dim(.08);});
B('air defenses around','pa1',0.1,(t,l,s)=>{dim(.08);});
B('Three: shell deliveries to Ukraine.','ub2',0.1,(t,l,s)=>{dim(.08);});
B('ukraine watch for','mh3',0.1,(t,l,s)=>{dim(.08);});
B('makers warning of','mh2',0.1,(t,l,s)=>{dim(.08);});
B('tnt is running','rh6',0.1,(t,l,s)=>{dim(.08);});
B('A factory older than the Second World War','dg8',0.1,(t,l,s)=>{dim(.08);});
B('gone in one','dg7',0.1,(t,l,s)=>{dim(.08);});
B('Fourteen dead.','rt4',0.1,(t,l,s)=>{dim(.08);});
B('A smuggling pipeline exposed four days earlier.','pd2',0.1,(t,l,s)=>{dim(.08);});
B('four days earlier','pd4',0.1,(t,l,s)=>{dim(.08);});
B('And one Polish factory now standing between Europe','nc10',0.1,(t,l,s)=>{dim(.08);});
B('between europe and','nc8',0.1,(t,l,s)=>{dim(.08);});
S('The question now is whether the next headline',[19.3,49.0,4.8,5.1],(t,l,s)=>{rs(t,s.t0,{fa:.4,flag:'flag_rs'});pl(t,s.t0,{fa:.4,flag:'flag_pl'});pin9(P9.bel,'BELGRADE',t,s.t0+.3,RUC,{dy:56});nitro(t,s.t0+.8,{lab:'BYDGOSZCZ'});neon([P9.bel,P9.byd],t,s.t0+1.2,1.4,YL,{w:5,dash:[14,9]});});
B('This story is moving fast.','dw2',0.1,(t,l,s)=>{dim(.08);});
B('you know what','dw10',0.1,(t,l,s)=>{dim(.08);});
B('you','dw5',0.1,(t,l,s)=>{dim(.08);});
