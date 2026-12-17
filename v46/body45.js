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
// ======================= NB28 MAPS — RUSSIA'S NUCLEAR POLL / POLAND'S BUNKERS =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',GR='#9aa4b2',PL_='616',RU_='643',EE_='233',FI_='246',LV_='428',LT_='440',UA_='804',BY_='112',GB_='826',FR_='250',DE_='276';
Object.assign(P9,{mal:[19.03,54.04],kal:[20.51,54.71],brd:[19.62,54.37],mos:[37.62,55.75],spb:[30.32,59.94],hel:[24.94,60.17],war:[21.01,52.23],uzh:[89.82,55.31],ple:[40.68,62.93],kyv:[30.52,50.45],bru:[4.35,50.85],lon:[-0.13,51.5],par:[2.35,48.86],ber:[13.4,52.52],tal:[24.75,59.44]});
function pl(t,t0,o={}){liftId(PL_,t,t0,o.col||NB,{h:o.h??8,fa:o.fa??.5,lw:3,flag:o.flag});}
function ru(t,t0,o={}){liftId(RU_,t,t0,RUC,{h:6,fa:o.fa??.35,lw:2});}
function fi(t,t0,o={}){liftId(FI_,t,t0,o.col||NB,{h:6,fa:o.fa??.45,lw:2,flag:o.flag});}
// ---- HOOK ----
// ---- PART 1 ----
// ---- PART 3 ----
// ---- PART 4 ----
// ---- PART 5 ----
// ---- WATCH ----

Object.assign(V,{yr4:['foot/v46/yr4.mp4','Yars ICBM launch, Plesetsk (archive), Oct 2019 · Russian Ministry of Defence'],yr3:['foot/v46/yr3.mp4','Yars ICBM launch, Plesetsk (archive), Oct 2019 · Russian Ministry of Defence'],bk2:['foot/v46/bk2.mp4','New shelter in Malbork, Poland, 15 Dec 2026 · Marcin Kierwiński (official)'],mm5:['foot/v46/mm5.mp4','Moscow metro, Kievskaya station (archive), Nov 2017 · Moscow Metro via Wikimedia (CC BY 3.0)'],mn2:['foot/v46/mn2.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],mn3:['foot/v46/mn3.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],cc1:['foot/v46/cc1.mp4','Call centre (illustrative stock footage) · Mixkit'],md5:['foot/v46/md5.mp4','Central Moscow in winter (archive), Jan 2021 · Good Walkers'],md10:['foot/v46/md10.mp4','Central Moscow in winter (archive), Jan 2021 · Good Walkers'],kr1:['foot/v46/kr1.mp4','Kremlin at night, Moscow (archive), 1 Jan 2025 · Kremlin (CC BY 4.0)'],kr3:['foot/v46/kr3.mp4','Kremlin at night, Moscow (archive), 1 Jan 2025 · Kremlin (CC BY 4.0)'],pl1:['foot/v46/pl1.mp4','Poland\'s safety handbook delivered to homes, 2026 · Poczta Polska'],pl4:['foot/v46/pl4.mp4','Poland\'s safety handbook delivered to homes, 2026 · Poczta Polska'],pl12:['foot/v46/pl12.mp4','Poland\'s safety handbook delivered to homes, 2026 · Poczta Polska'],sm4:['foot/v46/sm4.mp4','Sarmat ICBM test launch, 12 May 2026 · Russian Ministry of Defence'],et1:['foot/v46/et1.mp4','Defence positions built by Estonian engineers (archive), 2020 · Estonian Defence Forces'],et4:['foot/v46/et4.mp4','Defence positions built by Estonian engineers (archive), 2020 · Estonian Defence Forces'],mn5:['foot/v46/mn5.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],mn4:['foot/v46/mn4.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],mn12:['foot/v46/mn12.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],yx9:['foot/v46/yx9.mp4','Yars ICBM launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],yx11:['foot/v46/yx11.mp4','Yars ICBM launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],ch1:['foot/v46/ch1.mp4','Survey analysis (illustrative stock footage) · Mixkit'],mn11:['foot/v46/mn11.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],mn8:['foot/v46/mn8.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],kc1:['foot/v46/kc1.mp4','Kremlin clock at midnight, Moscow (archive), 1 Jan 2025 · Kremlin (CC BY 4.0)'],cd1:['foot/v46/cd1.mp4','Call centre (illustrative stock footage) · Mixkit'],cd3:['foot/v46/cd3.mp4','Call centre (illustrative stock footage) · Mixkit'],mn1:['foot/v46/mn1.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],mn13:['foot/v46/mn13.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],mn6:['foot/v46/mn6.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],md1:['foot/v46/md1.mp4','Central Moscow in winter (archive), Jan 2021 · Good Walkers'],md2:['foot/v46/md2.mp4','Central Moscow in winter (archive), Jan 2021 · Good Walkers'],md7:['foot/v46/md7.mp4','Central Moscow in winter (archive), Jan 2021 · Good Walkers'],cc2:['foot/v46/cc2.mp4','Call centre (illustrative stock footage) · Mixkit'],ch2:['foot/v46/ch2.mp4','Survey analysis (illustrative stock footage) · Mixkit'],yx10:['foot/v46/yx10.mp4','Yars ICBM launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],yx3:['foot/v46/yx3.mp4','Yars ICBM launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],mn7:['foot/v46/mn7.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],mn9:['foot/v46/mn9.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],cd2:['foot/v46/cd2.mp4','Call centre (illustrative stock footage) · Mixkit'],sm8:['foot/v46/sm8.mp4','Sarmat ICBM test launch, 12 May 2026 · Russian Ministry of Defence'],sm5:['foot/v46/sm5.mp4','Sarmat ICBM test launch, 12 May 2026 · Russian Ministry of Defence'],sm7:['foot/v46/sm7.mp4','Sarmat ICBM test launch, 12 May 2026 · Russian Ministry of Defence'],yr5:['foot/v46/yr5.mp4','Yars ICBM launch, Plesetsk (archive), Oct 2019 · Russian Ministry of Defence'],mm6:['foot/v46/mm6.mp4','Moscow metro, Kievskaya station (archive), Nov 2017 · Moscow Metro via Wikimedia (CC BY 3.0)'],mm2:['foot/v46/mm2.mp4','Moscow metro, Kievskaya station (archive), Nov 2017 · Moscow Metro via Wikimedia (CC BY 3.0)'],mm4:['foot/v46/mm4.mp4','Moscow metro, Kievskaya station (archive), Nov 2017 · Moscow Metro via Wikimedia (CC BY 3.0)'],mm7:['foot/v46/mm7.mp4','Moscow metro, Kievskaya station (archive), Nov 2017 · Moscow Metro via Wikimedia (CC BY 3.0)'],sq1:['foot/v46/sq1.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · olfocus'],sq9:['foot/v46/sq9.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · olfocus'],sp4:['foot/v46/sp4.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · Igor in Russia'],sp11:['foot/v46/sp11.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · Igor in Russia'],cc3:['foot/v46/cc3.mp4','Call centre (illustrative stock footage) · Mixkit'],sq7:['foot/v46/sq7.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · olfocus'],kr2:['foot/v46/kr2.mp4','Kremlin at night, Moscow (archive), 1 Jan 2025 · Kremlin (CC BY 4.0)'],kc2:['foot/v46/kc2.mp4','Kremlin clock at midnight, Moscow (archive), 1 Jan 2025 · Kremlin (CC BY 4.0)'],nd2:['foot/v46/nd2.mp4','Russian non-strategic nuclear drill, stage one (archive), May 2024 · Russian Ministry of Defence'],nd10:['foot/v46/nd10.mp4','Russian non-strategic nuclear drill, stage one (archive), May 2024 · Russian Ministry of Defence'],nd7:['foot/v46/nd7.mp4','Russian non-strategic nuclear drill, stage one (archive), May 2024 · Russian Ministry of Defence'],md6:['foot/v46/md6.mp4','Central Moscow in winter (archive), Jan 2021 · Good Walkers'],md9:['foot/v46/md9.mp4','Central Moscow in winter (archive), Jan 2021 · Good Walkers'],mn10:['foot/v46/mn10.mp4','Old Arbat street, Moscow (archive), Dec 2021 · Lost in Moscow'],nb10:['foot/v46/nb10.mp4','Russia–Belarus non-strategic nuclear drill (archive), Jun 2024 · Russian Ministry of Defence'],yr6:['foot/v46/yr6.mp4','Yars ICBM launch, Plesetsk (archive), Oct 2019 · Russian Ministry of Defence'],yx2:['foot/v46/yx2.mp4','Yars ICBM launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],yx6:['foot/v46/yx6.mp4','Yars ICBM launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],yx1:['foot/v46/yx1.mp4','Yars ICBM launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],ch3:['foot/v46/ch3.mp4','Survey analysis (illustrative stock footage) · Mixkit'],kz8:['foot/v46/kz8.mp4','MiG-31 with Kinzhal missile, exercise (archive), Feb 2022 · Russian Ministry of Defence'],nb7:['foot/v46/nb7.mp4','Russia–Belarus non-strategic nuclear drill (archive), Jun 2024 · Russian Ministry of Defence'],nd4:['foot/v46/nd4.mp4','Russian non-strategic nuclear drill, stage one (archive), May 2024 · Russian Ministry of Defence'],nd8:['foot/v46/nd8.mp4','Russian non-strategic nuclear drill, stage one (archive), May 2024 · Russian Ministry of Defence'],sp6:['foot/v46/sp6.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · Igor in Russia'],sp1:['foot/v46/sp1.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · Igor in Russia'],md8:['foot/v46/md8.mp4','Central Moscow in winter (archive), Jan 2021 · Good Walkers'],md3:['foot/v46/md3.mp4','Central Moscow in winter (archive), Jan 2021 · Good Walkers'],md4:['foot/v46/md4.mp4','Central Moscow in winter (archive), Jan 2021 · Good Walkers'],yr1:['foot/v46/yr1.mp4','Yars ICBM launch, Plesetsk (archive), Oct 2019 · Russian Ministry of Defence'],kc3:['foot/v46/kc3.mp4','Kremlin clock at midnight, Moscow (archive), 1 Jan 2025 · Kremlin (CC BY 4.0)'],kz9:['foot/v46/kz9.mp4','MiG-31 with Kinzhal missile, exercise (archive), Feb 2022 · Russian Ministry of Defence'],ik2:['foot/v46/ik2.mp4','Iskander missile launch, Kapustin Yar (archive), Aug 2019 · Russian Ministry of Defence'],ik1:['foot/v46/ik1.mp4','Iskander missile launch, Kapustin Yar (archive), Aug 2019 · Russian Ministry of Defence'],ik7:['foot/v46/ik7.mp4','Iskander missile launch, Kapustin Yar (archive), Aug 2019 · Russian Ministry of Defence'],ic9:['foot/v46/ic9.mp4','Iskander launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],ic6:['foot/v46/ic6.mp4','Iskander launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],ic3:['foot/v46/ic3.mp4','Iskander launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],nb4:['foot/v46/nb4.mp4','Russia–Belarus non-strategic nuclear drill (archive), Jun 2024 · Russian Ministry of Defence'],nb2:['foot/v46/nb2.mp4','Russia–Belarus non-strategic nuclear drill (archive), Jun 2024 · Russian Ministry of Defence'],nd6:['foot/v46/nd6.mp4','Russian non-strategic nuclear drill, stage one (archive), May 2024 · Russian Ministry of Defence'],nd11:['foot/v46/nd11.mp4','Russian non-strategic nuclear drill, stage one (archive), May 2024 · Russian Ministry of Defence'],nd1:['foot/v46/nd1.mp4','Russian non-strategic nuclear drill, stage one (archive), May 2024 · Russian Ministry of Defence'],kz1:['foot/v46/kz1.mp4','MiG-31 with Kinzhal missile, exercise (archive), Feb 2022 · Russian Ministry of Defence'],kz4:['foot/v46/kz4.mp4','MiG-31 with Kinzhal missile, exercise (archive), Feb 2022 · Russian Ministry of Defence'],pd1:['foot/v46/pd1.mp4','Putin on changes to the nuclear doctrine (archive), 25 Sep 2024 · Kremlin'],pd3:['foot/v46/pd3.mp4','Putin on changes to the nuclear doctrine (archive), 25 Sep 2024 · Kremlin'],pd2:['foot/v46/pd2.mp4','Putin on changes to the nuclear doctrine (archive), 25 Sep 2024 · Kremlin'],se1:['foot/v46/se1.mp4','Sarmat silo ejection test, Plesetsk (archive), Mar 2018 · Russian Ministry of Defence'],nb5:['foot/v46/nb5.mp4','Russia–Belarus non-strategic nuclear drill (archive), Jun 2024 · Russian Ministry of Defence'],ik4:['foot/v46/ik4.mp4','Iskander missile launch, Kapustin Yar (archive), Aug 2019 · Russian Ministry of Defence'],ik8:['foot/v46/ik8.mp4','Iskander missile launch, Kapustin Yar (archive), Aug 2019 · Russian Ministry of Defence'],me1:['foot/v46/me1.mp4','Dmitry Medvedev meets European parliamentarians, Moscow, 11 Dec 2026 · United Russia'],me2:['foot/v46/me2.mp4','Dmitry Medvedev meets European parliamentarians, Moscow, 11 Dec 2026 · United Russia'],me3:['foot/v46/me3.mp4','Dmitry Medvedev meets European parliamentarians, Moscow, 11 Dec 2026 · United Russia'],se2:['foot/v46/se2.mp4','Sarmat silo ejection test, Plesetsk (archive), Mar 2018 · Russian Ministry of Defence'],ic5:['foot/v46/ic5.mp4','Iskander launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],sm1:['foot/v46/sm1.mp4','Sarmat ICBM test launch, 12 May 2026 · Russian Ministry of Defence'],sm10:['foot/v46/sm10.mp4','Sarmat ICBM test launch, 12 May 2026 · Russian Ministry of Defence'],yx7:['foot/v46/yx7.mp4','Yars ICBM launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],nb11:['foot/v46/nb11.mp4','Russia–Belarus non-strategic nuclear drill (archive), Jun 2024 · Russian Ministry of Defence'],kz10:['foot/v46/kz10.mp4','MiG-31 with Kinzhal missile, exercise (archive), Feb 2022 · Russian Ministry of Defence'],yx5:['foot/v46/yx5.mp4','Yars ICBM launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],nd5:['foot/v46/nd5.mp4','Russian non-strategic nuclear drill, stage one (archive), May 2024 · Russian Ministry of Defence'],nd9:['foot/v46/nd9.mp4','Russian non-strategic nuclear drill, stage one (archive), May 2024 · Russian Ministry of Defence'],nb3:['foot/v46/nb3.mp4','Russia–Belarus non-strategic nuclear drill (archive), Jun 2024 · Russian Ministry of Defence'],nb9:['foot/v46/nb9.mp4','Russia–Belarus non-strategic nuclear drill (archive), Jun 2024 · Russian Ministry of Defence'],ic10:['foot/v46/ic10.mp4','Iskander launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],nd3:['foot/v46/nd3.mp4','Russian non-strategic nuclear drill, stage one (archive), May 2024 · Russian Ministry of Defence'],sm6:['foot/v46/sm6.mp4','Sarmat ICBM test launch, 12 May 2026 · Russian Ministry of Defence'],ic8:['foot/v46/ic8.mp4','Iskander launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],yx4:['foot/v46/yx4.mp4','Yars ICBM launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],nb8:['foot/v46/nb8.mp4','Russia–Belarus non-strategic nuclear drill (archive), Jun 2024 · Russian Ministry of Defence'],ic4:['foot/v46/ic4.mp4','Iskander launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],nb1:['foot/v46/nb1.mp4','Russia–Belarus non-strategic nuclear drill (archive), Jun 2024 · Russian Ministry of Defence'],ic12:['foot/v46/ic12.mp4','Iskander launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],sp5:['foot/v46/sp5.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · Igor in Russia'],sq3:['foot/v46/sq3.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · olfocus'],sq11:['foot/v46/sq11.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · olfocus'],ee3:['foot/v46/ee3.mp4','Estonian cadets in field training (illustrative), 2026 · Estonian Defence Forces'],fs4:['foot/v46/fs4.mp4','Finnish Border Guard jaegers, Lapland (illustrative) · Finnish Border Guard'],ee5:['foot/v46/ee5.mp4','Estonian cadets in field training (illustrative), 2026 · Estonian Defence Forces'],fs1:['foot/v46/fs1.mp4','Finnish Border Guard jaegers, Lapland (illustrative) · Finnish Border Guard'],fs5:['foot/v46/fs5.mp4','Finnish Border Guard jaegers, Lapland (illustrative) · Finnish Border Guard'],sp3:['foot/v46/sp3.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · Igor in Russia'],pb4:['foot/v46/pb4.mp4','Polish troops in Podlasie, eastern Poland (illustrative) · Polska Zbrojna'],et3:['foot/v46/et3.mp4','Defence positions built by Estonian engineers (archive), 2020 · Estonian Defence Forces'],sm2:['foot/v46/sm2.mp4','Sarmat ICBM test launch, 12 May 2026 · Russian Ministry of Defence'],fv1:['foot/v46/fv1.mp4','Finnish Border Guard readiness units (illustrative) · Finnish Border Guard'],sq5:['foot/v46/sq5.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · olfocus'],sq6:['foot/v46/sq6.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · olfocus'],sq4:['foot/v46/sq4.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · olfocus'],sq10:['foot/v46/sq10.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · olfocus'],sq8:['foot/v46/sq8.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · olfocus'],yr2:['foot/v46/yr2.mp4','Yars ICBM launch, Plesetsk (archive), Oct 2019 · Russian Ministry of Defence'],pb1:['foot/v46/pb1.mp4','Polish troops in Podlasie, eastern Poland (illustrative) · Polska Zbrojna'],pb2:['foot/v46/pb2.mp4','Polish troops in Podlasie, eastern Poland (illustrative) · Polska Zbrojna'],bk1:['foot/v46/bk1.mp4','New shelter in Malbork, Poland, 15 Dec 2026 · Marcin Kierwiński (official)'],sp12:['foot/v46/sp12.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · Igor in Russia'],et2:['foot/v46/et2.mp4','Defence positions built by Estonian engineers (archive), 2020 · Estonian Defence Forces'],pl2:['foot/v46/pl2.mp4','Poland\'s safety handbook delivered to homes, 2026 · Poczta Polska'],pl5:['foot/v46/pl5.mp4','Poland\'s safety handbook delivered to homes, 2026 · Poczta Polska'],pl8:['foot/v46/pl8.mp4','Poland\'s safety handbook delivered to homes, 2026 · Poczta Polska'],pl10:['foot/v46/pl10.mp4','Poland\'s safety handbook delivered to homes, 2026 · Poczta Polska'],fb1:['foot/v46/fb1.mp4','Finnish Border Guard maritime exercise (illustrative), 2026 · Finnish Border Guard'],fb3:['foot/v46/fb3.mp4','Finnish Border Guard maritime exercise (illustrative), 2026 · Finnish Border Guard'],fb2:['foot/v46/fb2.mp4','Finnish Border Guard maritime exercise (illustrative), 2026 · Finnish Border Guard'],ee6:['foot/v46/ee6.mp4','Estonian cadets in field training (illustrative), 2026 · Estonian Defence Forces'],et6:['foot/v46/et6.mp4','Defence positions built by Estonian engineers (archive), 2020 · Estonian Defence Forces'],et5:['foot/v46/et5.mp4','Defence positions built by Estonian engineers (archive), 2020 · Estonian Defence Forces'],fv4:['foot/v46/fv4.mp4','Finnish Border Guard readiness units (illustrative) · Finnish Border Guard'],ky2:['foot/v46/ky2.mp4','Christmas tree lighting, Sophia Square, Kyiv, 6 Dec 2026 · Ukrinform'],ky3:['foot/v46/ky3.mp4','Christmas tree lighting, Sophia Square, Kyiv, 6 Dec 2026 · Ukrinform'],ky7:['foot/v46/ky7.mp4','Christmas tree lighting, Sophia Square, Kyiv, 6 Dec 2026 · Ukrinform'],ky8:['foot/v46/ky8.mp4','Christmas tree lighting, Sophia Square, Kyiv, 6 Dec 2026 · Ukrinform'],ky4:['foot/v46/ky4.mp4','Christmas tree lighting, Sophia Square, Kyiv, 6 Dec 2026 · Ukrinform'],ky6:['foot/v46/ky6.mp4','Christmas tree lighting, Sophia Square, Kyiv, 6 Dec 2026 · Ukrinform'],ky1:['foot/v46/ky1.mp4','Christmas tree lighting, Sophia Square, Kyiv, 6 Dec 2026 · Ukrinform'],fs3:['foot/v46/fs3.mp4','Finnish Border Guard jaegers, Lapland (illustrative) · Finnish Border Guard'],fs2:['foot/v46/fs2.mp4','Finnish Border Guard jaegers, Lapland (illustrative) · Finnish Border Guard'],sp10:['foot/v46/sp10.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · Igor in Russia'],sp2:['foot/v46/sp2.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · Igor in Russia'],fs6:['foot/v46/fs6.mp4','Finnish Border Guard jaegers, Lapland (illustrative) · Finnish Border Guard'],sp8:['foot/v46/sp8.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · Igor in Russia'],yx8:['foot/v46/yx8.mp4','Yars ICBM launch exercise (archive), Feb 2022 · Russian Ministry of Defence'],pl9:['foot/v46/pl9.mp4','Poland\'s safety handbook delivered to homes, 2026 · Poczta Polska'],sp9:['foot/v46/sp9.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · Igor in Russia'],sq2:['foot/v46/sq2.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · olfocus'],sq12:['foot/v46/sq12.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · olfocus'],sp7:['foot/v46/sp7.mp4','Nevsky Prospekt, Saint Petersburg (archive), Mar 2021 · Igor in Russia'],pl7:['foot/v46/pl7.mp4','Poland\'s safety handbook delivered to homes, 2026 · Poczta Polska']});
B('Russia Is Asking Its People About Nuking Ukraine','yr4',0.1,(t,l,s)=>{dim(.08);});
B('about nuking ukraine','yr3',0.1,(t,l,s)=>{dim(.08);});
B('Now Poland Is Building Bunkers','bk2',0.1,(t,l,s)=>{dim(.08);});
S('"Some military experts think that it is permissible',[30,50,4,4],(t,l,s)=>stmt('img_ss_mt2',null,null,'','',t,s,C.amber,{src:'The Moscow Times · 16 Dec 2026'}));
B('That sentence has been put','mm5',0.1,(t,l,s)=>{dim(.08);});
B('in front of ordinary Russians.','mn2',0.1,(t,l,s)=>{dim(.08);});
B('Not by a blogger.','mn3',0.1,(t,l,s)=>{dim(.08);});
B('By Russia\'s main state-run polling agency.','cc1',0.1,(t,l,s)=>{dim(.08);});
B('And they were asked one thing:','md5',0.1,(t,l,s)=>{dim(.08);});
B('where do you','md10',0.1,(t,l,s)=>{dim(.08);});
S('The Moscow Times has seen the screenshots.',[30,50,4,4],(t,l,s)=>stmt('img_ss_mt',null,null,'','',t,s,C.amber,{src:'The Moscow Times · 16 Dec 2026'}));
B('And the agency behind them has refused to say a word.','kr1',0.1,(t,l,s)=>{dim(.08);});
B('to say a','kr3',0.1,(t,l,s)=>{dim(.08);});
S('At almost the same time, in the Polish town of Malbork,',[19.5,54.3,7.5,8.0],(t,l,s)=>{pl(t,s.t0+.2,{flag:'flag_pl'});ru(t,s.t0+.5);pin9(P9.mal,'MALBORK',t,s.t0+1.0,YL,{dy:-54});pin9(P9.kal,'KALININGRAD · RUSSIA',t,s.t0+1.4,RUC,{dy:-54});ruler(P9.mal,P9.brd,'≈50 KM',t,s.t0+1.8,YL);if(t>s.t0+2.4)tagLbl('NEW 180-PERSON SHELTER · 15 DEC 2026',W/2,H-150,YL,A(t,s.t0+2.4,.3));},{sx:[[0,'whoosh_long',-20]]});
S('a new bunker for one hundred and eighty people',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_bk1',t,s,'New shelter for 180 people, Malbork, 15 Dec 2026 · Polish Interior Ministry (MSWiA)');});
B('And Poland is putting seventeen billion zloty','pl1',0.1,(t,l,s)=>{dim(.08);});
B('billion zloty into','pl4',0.1,(t,l,s)=>{dim(.08);});
B('network of shelters','pl12',0.1,(t,l,s)=>{dim(.08);});
B('So, is Moscow preparing its own people for something?','sm4',0.1,(t,l,s)=>{dim(.08);});
B('And why is Europe suddenly digging underground?','et1',0.1,(t,l,s)=>{dim(.08);});
B('digging underground there\'s','et4',0.1,(t,l,s)=>{dim(.08);});
B('There\'s also one number,','mn5',0.1,(t,l,s)=>{dim(.08);});
B('russians were asked','mn4',0.1,(t,l,s)=>{dim(.08);});
B('that most reports','mn12',0.1,(t,l,s)=>{dim(.08);});
B('It changes how you see this whole story.','yx9',0.1,(t,l,s)=>{dim(.08);});
B('story we\'ll get','yx11',0.1,(t,l,s)=>{dim(.08);});
B('First, the questions themselves.','ch1',0.1,(t,l,s)=>{dim(.08);tag('1 · THE QUESTIONS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('The agency is called VTsIOM,','mn11',0.1,(t,l,s)=>{dim(.08);});
B('russian public opinion','mn8',0.1,(t,l,s)=>{dim(.08);});
B('It is owned by the Russian state.','kc1',0.1,(t,l,s)=>{dim(.08);});
B('The questions appeared in a project called Ekipazh.','cd1',0.1,(t,l,s)=>{dim(.08);});
B('ekipazh that\'s russian','cd3',0.1,(t,l,s)=>{dim(.08);});
B('It is a closed panel:','mn1',0.1,(t,l,s)=>{dim(.08);});
B('hundred people asked','mn13',0.1,(t,l,s)=>{dim(.08);});
B('every three to','mn6',0.1,(t,l,s)=>{dim(.08);});
B('Most of the questions are routine.','md1',0.1,(t,l,s)=>{dim(.08);});
B('trust in the','md2',0.1,(t,l,s)=>{dim(.08);});
B('like how the','md7',0.1,(t,l,s)=>{dim(.08);});
B('This time, two new ones appeared.','cc2',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('The first gave people a scale from one to seven.','ch2',0.1,(t,l,s)=>{dim(.08);});
B('At one end:','yx10',0.1,(t,l,s)=>{dim(.08);});
B('use nuclear weapons','yx3',0.1,(t,l,s)=>{dim(.08);});
B('At the other end:','mn7',0.1,(t,l,s)=>{dim(.08);});
B('unacceptable under any','mn9',0.1,(t,l,s)=>{dim(.08);});
B('Pick your number.','cd2',0.1,(t,l,s)=>{dim(.08);});
S('The second asked how much you agree with this sentence:',[30,50,4,4],(t,l,s)=>stmt('img_ss_mt3',null,null,'','',t,s,C.amber,{src:'The Moscow Times · 16 Dec 2026'}));
B('Read that one again.','sm8',0.1,(t,l,s)=>{dim(.08);});
B('can deter a','sm5',0.1,(t,l,s)=>{dim(.08);});
B('russia must avoid','sm7',0.1,(t,l,s)=>{dim(.08);});
B('Win one.','yr5',0.1,(t,l,s)=>{dim(.08);});
B('According to a source who spoke to The Moscow Times,','mm6',0.1,(t,l,s)=>{dim(.08);});
B('times this is','mm2',0.1,(t,l,s)=>{dim(.08);});
B('these have been','mm4',0.1,(t,l,s)=>{dim(.08);});
B('it may not','mm7',0.1,(t,l,s)=>{dim(.08);});
S('A man in Saint Petersburg told the paper',[30.3,59.9,8.0,8.4],(t,l,s)=>{ru(t,s.t0);pin9(P9.spb,'SAINT PETERSBURG',t,s.t0+.4,YL,{dy:-54});icon3('flagw_phone',P9.spb,90,t,s.t0+.9,{});if(t>s.t0+1.6)tagLbl('VTsIOM PHONE POLL · NOVEMBER 2026 · SAME QUESTIONS',W/2,H-150,YL,A(t,s.t0+1.6,.3));});
B('in one of its regular phone polls,','sq1',0.1,(t,l,s)=>{dim(.08);});
B('asked him almost','sq9',0.1,(t,l,s)=>{dim(.08);});
B('He said he had never been asked anything like it before.','sp4',0.1,(t,l,s)=>{dim(.08);});
B('anything like it','sp11',0.1,(t,l,s)=>{dim(.08);});
B('The Moscow Times asked VTsIOM to comment.','cc3',0.1,(t,l,s)=>{dim(.08);});
B('comment several times','sq7',0.1,(t,l,s)=>{dim(.08);});
B('No answer.','kr2',0.1,(t,l,s)=>{dim(.08);});
B('So why would a state pollster ask this, now?','kc2',0.1,(t,l,s)=>{dim(.08);tag('2 · WHY ASK THIS NOW',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('That is where the experts split.','nd2',0.1,(t,l,s)=>{dim(.08);});
B('and what they','nd10',0.1,(t,l,s)=>{dim(.08);});
B('more than the','nd7',0.1,(t,l,s)=>{dim(.08);});
S('Greg Yudin is a Russian sociologist',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_yu',t,s,'Greg Yudin, sociologist (archive), 2019 · Ivan A. via Wikimedia (CC BY-SA 4.0)');});
B('His view: the Kremlin may be testing','md6',0.1,(t,l,s)=>{dim(.08);});
B('warnings are landing','md9',0.1,(t,l,s)=>{dim(.08);});
B('Or it may be building a starting point,','mn10',0.1,(t,l,s)=>{dim(.08);});
B('point a baseline','nb10',0.1,(t,l,s)=>{dim(.08);});
B('campaign on state','yr6',0.1,(t,l,s)=>{dim(.08);});
B('And here is the part that matters.','yx2',0.1,(t,l,s)=>{dim(.08);});
B('warned that results','yx6',0.1,(t,l,s)=>{dim(.08);});
B('to show overwhelming','yx1',0.1,(t,l,s)=>{dim(.08);});
B('In other words, the poll would not be measuring opinion.','ch3',0.1,(t,l,s)=>{dim(.08);});
B('not be measuring','kz8',0.1,(t,l,s)=>{dim(.08);});
B('It would be making it.','nb7',0.1,(t,l,s)=>{dim(.08);});
S('Margarita Zavadskaya, at the Finnish Institute',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_za',t,s,'Margarita Zavadskaya, Finnish Institute of International Affairs · FIIA');});
B('testing whether Russians would accept a tactical nuclear weapon.','nd4',0.1,(t,l,s)=>{dim(.08);});
B('tactical nuclear weapon','nd8',0.1,(t,l,s)=>{dim(.08);});
B('Her milder reading is simply mapping how people feel.','sp6',0.1,(t,l,s)=>{dim(.08);});
B('how people feel','sp1',0.1,(t,l,s)=>{dim(.08);});
B('A third expert, speaking anonymously,','md8',0.1,(t,l,s)=>{dim(.08);});
B('something else a','md3',0.1,(t,l,s)=>{dim(.08);});
B('one may reflect','md4',0.1,(t,l,s)=>{dim(.08);});
B('elite russians more','yr1',0.1,(t,l,s)=>{dim(.08);});
B('Which raises its own question:','kc3',0.1,(t,l,s)=>{dim(.08);});
B('is moscow really','kz9',0.1,(t,l,s)=>{dim(.08);});
B('Why does that difference matter?','ik2',0.1,(t,l,s)=>{dim(.08);});
B('tactical nuclear weapon','ik1',0.1,(t,l,s)=>{dim(.08);});
B('destroying missile most','ik7',0.1,(t,l,s)=>{dim(.08);});
B('It is smaller, meant for a battlefield,','ic9',0.1,(t,l,s)=>{dim(.08);});
B('and by western','ic6',0.1,(t,l,s)=>{dim(.08);});
B('well over a','ic3',0.1,(t,l,s)=>{dim(.08);});
B('That is exactly why some in Moscow talk about them','nb4',0.1,(t,l,s)=>{dim(.08);});
B('about them as','nb2',0.1,(t,l,s)=>{dim(.08);});
B('And that is exactly what this scale from one to seven','nd6',0.1,(t,l,s)=>{dim(.08);});
B('to seven seems','nd11',0.1,(t,l,s)=>{dim(.08);});
B('many russians already','nd1',0.1,(t,l,s)=>{dim(.08);});
B('Now, a single poll would be easy to dismiss.','kz1',0.1,(t,l,s)=>{dim(.08);tag('3 · ONE WEEK IN MOSCOW',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('but look at','kz4',0.1,(t,l,s)=>{dim(.08);});
S('To understand that week, you need one date: November 2024.',[16,51,4.2,4.5],(t,l,s)=>{ru(t,s.t0);liftId(UA_,t,s.t0+.4,NB,{h:6,fa:.5,lw:2,flag:'flag_ua'});[[GB_,P9.lon],[FR_,P9.par]].forEach(([c,p],i)=>{liftId(c,t,s.t0+1.0+i*.3,YL,{h:5,fa:.35,lw:2});});neon([P9.lon,[18,50.8],P9.kyv],t,s.t0+1.6,1.2,YL,{w:4,dash:[12,9]});neon([P9.par,[16,49.2],P9.kyv],t,s.t0+1.8,1.2,YL,{w:4,dash:[12,9]});if(t>s.t0+2.6)tagLbl('NOV 2024 DOCTRINE · NON-NUCLEAR STATE + NUCLEAR BACKER = "JOINT ATTACK"',W/2,H-150,YL,A(t,s.t0+2.6,.3));});
B('That month, Putin signed a new version','pd1',0.1,(t,l,s)=>{dim(.08);});
B('russia\'s nuclear doctrine','pd3',0.1,(t,l,s)=>{dim(.08);});
B('attack on russia','pd2',0.1,(t,l,s)=>{dim(.08);});
B('backed by a','se1',0.1,(t,l,s)=>{dim(.08);});
B('as a joint','nb5',0.1,(t,l,s)=>{dim(.08);});
B('And it lowered the bar for a nuclear response','ik4',0.1,(t,l,s)=>{dim(.08);});
B('a massive air','ik8',0.1,(t,l,s)=>{dim(.08);});
S('On December eleventh, Dmitry Medvedev',[22,53,4.2,4.5],(t,l,s)=>{ru(t,s.t0);pin9(P9.mos,'MOSCOW',t,s.t0+.3,RUC,{dy:-50});pin9(P9.bru,'EUROPEAN PARLIAMENT MEMBERS',t,s.t0+.7,NB,{dy:-50});neon([P9.bru,P9.ber,[28,54.5],P9.mos],t,s.t0+1.0,1.6,NB,{w:5,dash:[14,9]});if(t>s.t0+2.4)tagLbl('MEETING WITH MEDVEDEV · MOSCOW · 11 DEC 2026',W/2,H-150,YL,A(t,s.t0+2.4,.3));});
B('Quoting Russia\'s official nuclear doctrine,','me1',0.1,(t,l,s)=>{dim(.08);});
B('them that a','me2',0.1,(t,l,s)=>{dim(.08);});
B('could be followed','me3',0.1,(t,l,s)=>{dim(.08);});
B('Two days later, on December thirteenth,','se2',0.1,(t,l,s)=>{dim(.08);});
B('thirteenth vladimir putin','ic5',0.1,(t,l,s)=>{dim(.08);});
B('that the Sarmat, Russia\'s heaviest intercontinental missile,','sm1',0.1,(t,l,s)=>{dim(.08);});
B('heaviest intercontinental missile','sm10',0.1,(t,l,s)=>{dim(.08);});
S('the one the West calls',[72,58,3.1,3.4],(t,l,s)=>{ru(t,s.t0,{fa:.3});pin9(P9.uzh,'UZHUR · KRASNOYARSK REGION',t,s.t0+.5,RUC,{dy:-54});icon3('flagw_nuke',P9.uzh,80,t,s.t0+1.0,{});ping(P9.uzh,t,s.t0+1.2,RUC,40);if(t>s.t0+1.8)tagLbl('RS-28 SARMAT · "ON COMBAT DUTY" · PUTIN, 13 DEC 2026',W/2,H-150,YL,A(t,s.t0+1.8,.3));});
B('had been on combat duty','yx7',0.1,(t,l,s)=>{dim(.08);});
B('And now Aleksey Zhuravlev,','nb11',0.1,(t,l,s)=>{dim(.08);});
B('chairman of the','kz10',0.1,(t,l,s)=>{dim(.08);});
B('committee went further','yx5',0.1,(t,l,s)=>{dim(.08);});
B('He said tactical nuclear weapons should no longer be treated as theory.','nd5',0.1,(t,l,s)=>{dim(.08);});
B('no longer be','nd9',0.1,(t,l,s)=>{dim(.08);});
B('Quote: "If necessary, we are obliged to use them."','nb3',0.1,(t,l,s)=>{dim(.08);});
B('we are obliged','nb9',0.1,(t,l,s)=>{dim(.08);});
B('A pollster asking the question.','ic10',0.1,(t,l,s)=>{dim(.08);});
B('A security chief explaining the doctrine.','nd3',0.1,(t,l,s)=>{dim(.08);});
B('A president unveiling the missile.','sm6',0.1,(t,l,s)=>{dim(.08);});
B('A lawmaker saying the quiet part out loud.','ic8',0.1,(t,l,s)=>{dim(.08);});
B('All inside a few days.','yx4',0.1,(t,l,s)=>{dim(.08);});
B('If you want to know what Moscow does next,','nb8',0.1,(t,l,s)=>{dim(.08);chip('SUBSCRIBE · NORTHBOUND',0,330,t,s.t0+0.4,C.amber);});
B('europe does in','ic4',0.1,(t,l,s)=>{dim(.08);});
B('northbound we follow','nb1',0.1,(t,l,s)=>{dim(.08);});
B('tell you the','ic12',0.1,(t,l,s)=>{dim(.08);});
B('Now, that number I promised you.','sp5',0.1,(t,l,s)=>{dim(.08);tag('4 · THE NUMBER — AND POLAND',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('This is not the first time Russians have been asked','sq3',0.1,(t,l,s)=>{dim(.08);});
B('about nuclear weapons','sq11',0.1,(t,l,s)=>{dim(.08);});
S('In November 2024, the independent Levada Center asked a similar question.',[38,57,3.6,3.8],(t,l,s)=>{ru(t,s.t0,{fa:.25});bars9([['COULD BE JUSTIFIED',39,RUC],['NOT JUSTIFIED',45,GR]],t,s.t0+.6,W/2-300,H-190,{bw:260,hmax:420});if(t>s.t0+2.2)tagLbl('LEVADA CENTER · NOV 2024 · NUCLEAR USE IN UKRAINE (%)',W/2,150,YL,A(t,s.t0+2.2,.3));});
B('percent said no','ee3',0.1,(t,l,s)=>{dim(.08);});
B('Think about that.','fs4',0.1,(t,l,s)=>{dim(.08);});
B('in ten russians','ee5',0.1,(t,l,s)=>{dim(.08);});
B('That was an independent pollster, asking openly.','fs1',0.1,(t,l,s)=>{dim(.08);});
B('asking openly now','fs5',0.1,(t,l,s)=>{dim(.08);});
B('Now the state\'s own pollster is asking quietly,','sp3',0.1,(t,l,s)=>{dim(.08);});
B('in a closed','pb4',0.1,(t,l,s)=>{dim(.08);});
B('show exactly how','et3',0.1,(t,l,s)=>{dim(.08);});
B('If the Kremlin wanted a number to point to,','sm2',0.1,(t,l,s)=>{dim(.08);});
B('would not be','fv1',0.1,(t,l,s)=>{dim(.08);});
B('And remember, the people who answered Levada in 2024','sq5',0.1,(t,l,s)=>{dim(.08);});
B('2024 had not','sq6',0.1,(t,l,s)=>{dim(.08);});
B('a new heavy','sq4',0.1,(t,l,s)=>{dim(.08);});
B('a senior lawmaker','sq10',0.1,(t,l,s)=>{dim(.08);});
B('use nuclear weapons','sq8',0.1,(t,l,s)=>{dim(.08);});
B('They have now.','yr2',0.1,(t,l,s)=>{dim(.08);});
B('And that is why the second half of this story is not in Moscow.','pb1',0.1,(t,l,s)=>{dim(.08);});
B('in moscow it\'s','pb2',0.1,(t,l,s)=>{dim(.08);});
S('Poland\'s interior minister, Marcin Kierwiński,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_kw',t,s,'Interior Minister Marcin Kierwiński (official portrait) · Polish Interior Ministry (MSWiA)');});
S('Malbork sits close to the border with Kaliningrad,',[20.2,54.5,8.0,8.4],(t,l,s)=>{pl(t,s.t0,{flag:'flag_pl'});ru(t,s.t0+.3,{fa:.5});pin9(P9.mal,'MALBORK',t,s.t0+.7,YL,{dy:-54});pin9(P9.kal,'KALININGRAD',t,s.t0+1.0,RUC,{dy:-54});ping(P9.kal,t,s.t0+1.4,RUC,50);if(t>s.t0+2)tagLbl('RUSSIA\'S ARMED EXCLAVE ON THE BALTIC',W/2,H-150,YL,A(t,s.t0+2,.3));});
S('For decades after the Cold War,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_mc1',t,s,'Malbork in winter (archive), Dec 2009 · Wasielgallery via Wikimedia (CC BY 3.0)');});
B('The minister\'s verdict on those years:','bk1',0.1,(t,l,s)=>{dim(.08);tagLbl('"A FALSE SENSE OF SECURITY" · MARCIN KIERWIŃSKI',W/2,H-150,C.amber,A(t,s.t0+.5,.3));});
B('recent years have','sp12',0.1,(t,l,s)=>{dim(.08);});
B('merely a false','et2',0.1,(t,l,s)=>{dim(.08);});
S('The numbers are big.',[19.4,52.0,5.6,6.0],(t,l,s)=>{pl(t,s.t0,{flag:'flag_pl',fa:.55});bigLbl('PLN 17 BN',[19.4,52.6],t,s.t0+.6,{size:110});if(t>s.t0+1.6)tagLbl('SHELTER NETWORK · + PLN 102 BN FIVE-YEAR CIVIL DEFENCE PLAN',W/2,H-150,YL,A(t,s.t0+1.6,.3));});
S('And a five-year civil defence programme',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sh1',t,s,'Shelter blast doors, Wroclaw, Poland, 13 Nov 2026 · City of Wroclaw');});
B('This did not start this week.','pl2',0.1,(t,l,s)=>{dim(.08);});
B('Earlier this year, Poland sent a safety handbook','pl5',0.1,(t,l,s)=>{dim(.08);});
B('a safety handbook','pl8',0.1,(t,l,s)=>{dim(.08);});
B('million households in','pl10',0.1,(t,l,s)=>{dim(.08);});
S('In September, it announced that eighty-five thousand shelters',[19.4,52.0,5.6,6.0],(t,l,s)=>{pl(t,s.t0,{flag:'flag_pl',fa:.45});pingsIn([15.2,49.6,23.6,54.3],34,t,s.t0+.4,YL,22,.07);if(t>s.t0+2)tagLbl('85,000 SHELTERS TO BE MARKED · SEP 2026',W/2,H-150,YL,A(t,s.t0+2,.3));});
S('would be marked with clear signs,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sh2',t,s,'Shelter sign being installed, Wroclaw, 13 Nov 2026 · City of Wroclaw');});
S('and that evacuation plans were being drawn up.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sh3',t,s,'Steel hatch of a temporary shelter, Jędrzejów, Poland, 14 Dec 2026 · Świętokrzyskie Voivodeship Office');});
S('Last month, three Russian missiles came down on Polish soil.',[24,52,4.6,5.0],(t,l,s)=>{pl(t,s.t0,{col:RUC,flag:'flag_pl'});ru(t,s.t0+.2,{fa:.3});liftId(UA_,t,s.t0+.2,GR,{h:4,fa:.3,lw:2});icon3('flagw_cruise',[21.5,51.6],90,t,s.t0+.8,{});if(t>s.t0+1.6)tagLbl('3 RUSSIAN KH-101 CRUISE MISSILES · 20 NOV 2026',W/2,H-150,YL,A(t,s.t0+1.6,.3));});
S('For people in Malbork,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_bk2',t,s,'Site of the new Malbork shelter, 15 Dec 2026 · Pomeranian Voivodeship Office');});
S('Finland is moving too.',[28.5,64.0,4.8,5.1],(t,l,s)=>{fi(t,s.t0,{flag:'flag_fi'});ru(t,s.t0+.2);neon([[28.9,69.0],[28.4,68.2],[30.0,67.6],[29.1,66.9],[30.0,65.7],[29.6,64.9],[30.5,64.3],[30.0,63.7],[31.5,62.9],[30.0,61.6],[28.0,60.6]],t,s.t0+.8,2.0,YL,{w:6});if(t>s.t0+2.6)tagLbl('1,340 KM / 830 MILES WITH RUSSIA · NEW COUNTER-DRONE SYSTEMS',W/2,H-150,YL,A(t,s.t0+2.6,.3));});
B('The general in charge, Jari Tolppanen,','fb1',0.1,(t,l,s)=>{dim(.08);});
B('tolppanen said this','fb3',0.1,(t,l,s)=>{dim(.08);});
B('what we have seen of the use and development','fb2',0.1,(t,l,s)=>{dim(.08);});
B('systems is only','ee6',0.1,(t,l,s)=>{dim(.08);});
S('Estonia has gone further still,',[25.5,58.8,6.3,6.7],(t,l,s)=>{liftId(EE_,t,s.t0,NB,{h:6,fa:.5,lw:3,flag:'flag_ee'});ru(t,s.t0+.3);pin9(P9.tal,'TALLINN',t,s.t0+.7,'#ffffff',{dy:-50});if(t>s.t0+1.4)tagLbl('WARNING: WAR COULD START AS EARLY AS 2028',W/2,H-150,YL,A(t,s.t0+1.4,.3));});
B('if NATO does not strengthen its defences.','et6',0.1,(t,l,s)=>{dim(.08);});
S('So on one side of the border,',[28,57,4.2,4.5],(t,l,s)=>{ru(t,s.t0,{fa:.45});[PL_,FI_,EE_,LV_,LT_].forEach((c,i)=>liftId(c,t,s.t0+.5+i*.15,NB,{h:5,fa:.45,lw:2}));pin9(P9.mos,'NUCLEAR POLL',t,s.t0+1.2,RUC,{dy:-50});pin9(P9.war,'BUNKERS',t,s.t0+1.8,YL,{dy:-50});pin9(P9.hel,'DRONE SHIELD',t,s.t0+2.2,YL,{dy:-50});});
B('On the other side, governments are pouring concrete.','et5',0.1,(t,l,s)=>{dim(.08);});
B('pouring concrete but','fv4',0.1,(t,l,s)=>{dim(.08);});
B('But there is another side to this, and it matters.','ky2',0.1,(t,l,s)=>{dim(.08);tag('5 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Nothing here shows that Putin has authorised,','ky3',0.1,(t,l,s)=>{dim(.08);});
B('is preparing a','ky7',0.1,(t,l,s)=>{dim(.08);});
B('The poll is a poll.','ky8',0.1,(t,l,s)=>{dim(.08);});
B('Zhuravlev is a nationalist lawmaker,','ky4',0.1,(t,l,s)=>{dim(.08);});
B('not the man','ky6',0.1,(t,l,s)=>{dim(.08);});
S('And Russia has used nuclear talk for years as a pressure tool,',[20,53,4.2,4.5],(t,l,s)=>{ru(t,s.t0);pin9(P9.mos,'MOSCOW',t,s.t0+.3,RUC,{dy:-50});[P9.ber,P9.lon,P9.par,P9.war].forEach((p,i)=>{neon([P9.mos,p],t,s.t0+.7+i*.3,1.0,RUC,{w:4,dash:[12,9]});ping(p,t,s.t0+1.6+i*.3,RUC,30);});if(t>s.t0+2.4)tagLbl('NUCLEAR WARNINGS · AIMED AT WESTERN WEAPONS FOR UKRAINE',W/2,H-150,YL,A(t,s.t0+2.4,.3));});
S('Even the Sarmat announcement comes with doubts.',[40.6,62.9,6.6,7.0],(t,l,s)=>{ru(t,s.t0,{fa:.3});pin9(P9.ple,'PLESETSK TEST SITE',t,s.t0+.4,RUC,{dy:-54});xmark(P9.ple,t,s.t0+1.0,34);if(t>s.t0+1.6)tagLbl('SEP 2024 · SILO EXPLOSION SEEN BY SATELLITE · SUSPECTED FAILED TEST',W/2,H-150,YL,A(t,s.t0+1.6,.3));});
B('no base analysts say his','ky1',0.1,(t,l,s)=>{dim(.08);});
B('Analysts say his claim has not been independently confirmed.','sm2',0.1,(t,l,s)=>{dim(.08);});
B('independently confirmed moscow\'s','sm4',0.1,(t,l,s)=>{dim(.08);});
B('Moscow\'s message, through Medvedev,','kr1',0.1,(t,l,s)=>{dim(.08);});
B('is not waving','kr3',0.1,(t,l,s)=>{dim(.08);});
B('that europeans should','kr2',0.1,(t,l,s)=>{dim(.08);});
S('And Russia has announced a pause in strikes on Ukraine',[31,49,5.0,5.3],(t,l,s)=>{liftId(UA_,t,s.t0,NB,{h:6,fa:.5,lw:3,flag:'flag_ua'});ru(t,s.t0+.3);pin9(P9.kyv,'KYIV',t,s.t0+.7,'#ffffff',{dy:-50});if(t>s.t0+1.4)tagLbl('ANNOUNCED PAUSE · CHRISTMAS · NEW YEAR · ORTHODOX CHRISTMAS',W/2,H-150,YL,A(t,s.t0+1.4,.3));});
B('Britain says it hopes Moscow keeps that promise,','ky1',0.1,(t,l,s)=>{dim(.08);});
B('but that a','ky2',0.1,(t,l,s)=>{dim(.08);});
B('for a real','ky3',0.1,(t,l,s)=>{dim(.08);});
B('So what should you watch?','fs3',0.1,(t,l,s)=>{dim(.08);tag('6 · WHAT TO WATCH',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('First, whether VTsIOM ever publishes these results,','fs2',0.1,(t,l,s)=>{dim(.08);});
B('these results and','sp10',0.1,(t,l,s)=>{dim(.08);});
B('A headline like "most Russians accept nuclear use"','sp2',0.1,(t,l,s)=>{dim(.08);});
B('use would be','fs6',0.1,(t,l,s)=>{dim(.08);});
B('Second, state television.','sp8',0.1,(t,l,s)=>{dim(.08);});
B('yudin is right','yx8',0.1,(t,l,s)=>{dim(.08);});
B('would follow the','pl9',0.1,(t,l,s)=>{dim(.08);});
B('Watch the evening talk shows.','sp9',0.1,(t,l,s)=>{dim(.08);});
B('Third, the next round of the panel.','sq2',0.1,(t,l,s)=>{dim(.08);});
B('every three to','sq12',0.1,(t,l,s)=>{dim(.08);});
B('If the nuclear questions come back in the spring,','sp7',0.1,(t,l,s)=>{dim(.08);});
B('and the numbers','pl7',0.1,(t,l,s)=>{dim(.08);});
B('tell us the','sp11',0.1,(t,l,s)=>{dim(.08);});
S('And fourth, Poland and Finland.',[25,57.5,4.3,4.6],(t,l,s)=>{ru(t,s.t0,{fa:.3});pl(t,s.t0+.3,{flag:'flag_pl'});fi(t,s.t0+.6,{flag:'flag_fi'});pin9(P9.war,'BUNKERS',t,s.t0+1.2,YL,{dy:-50});pin9(P9.hel,'DRONE SHIELD',t,s.t0+1.6,YL,{dy:-50});});
B('Bunkers and drone shields are slow, expensive and quiet.','pl8',0.1,(t,l,s)=>{dim(.08);});
B('expensive and quiet','pl4',0.1,(t,l,s)=>{dim(.08);});
B('They are what governments build','pb2',0.1,(t,l,s)=>{dim(.08);});
B('believing the threat','pb4',0.1,(t,l,s)=>{dim(.08);});
B('Here is my question for you.','ky8',0.1,(t,l,s)=>{dim(.08);chip('YOUR TURN',0,330,t,s.t0+0.4,C.amber);});
B('this poll a','ky7',0.1,(t,l,s)=>{dim(.08);});
B('weapons or is','ky4',0.1,(t,l,s)=>{dim(.08);});
B('at europe more','ky6',0.1,(t,l,s)=>{dim(.08);});
B('Tell me in the comments.','mn13',0.1,(t,l,s)=>{dim(.08);chip('COMMENT BELOW',0,330,t,s.t0+0.4,C.amber);});
B('And if you want to know the moment those results come out,','mn8',0.1,(t,l,s)=>{dim(.08);chip('SUBSCRIBE · NORTHBOUND',0,330,t,s.t0+0.4,C.amber);});
B('out subscribe to','mn4',0.1,(t,l,s)=>{dim(.08);});
