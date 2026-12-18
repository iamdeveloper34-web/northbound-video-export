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

// ======================= NB29 MAPS — NEW BASES / NATO 2030 =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',GR='#9aa4b2',RU_='643',UA_='804',BY_='112',LT_='440',LV_='428',EE_='233',PL_='616',FI_='246',SE_='752',NO_='578',DE_='276';
Object.assign(P9,{mos:[37.62,55.75],kal:[20.51,54.71],vil:[25.28,54.69],war:[21.01,52.23],hel:[24.94,60.17],ptz:[34.35,61.78],nvil:[34.10,61.90],kam:[29.05,60.68],mur:[33.08,68.97],kor:[30.9,69.4],len:[30.3,59.95],fib:[31.4,62.5],min:[27.56,53.9],rud:[25.15,54.38],suw:[23.2,54.2],bru:[4.42,50.88],kh:[36.23,49.99]});
function ru(t,t0,o={}){liftId(RU_,t,t0,o.col||RUC,{h:6,fa:o.fa??.35,lw:2,flag:o.flag});}
function nato(ids,t,t0,o={}){ids.forEach((c,i)=>liftId(c,t,t0+i*.12,o.col||NB,{h:5,fa:o.fa??.45,lw:2,flag:o.flags?o.flags[i]:undefined}));}
function bottomTag(s,t,t0){if(t>t0)tagLbl(s,W/2,H-150,YL,A(t,t0,.3));}
function sub2(l1,l2,t,t0){if(t<t0)return;ctx.save();ctx.globalAlpha=A(t,t0,.25);ctx.font='600 40px Oswald';ctx.textAlign='center';ctx.textBaseline='middle';const ls=l2?[l1,l2]:[l1];ls.forEach((s,i)=>{const w=ctx.measureText(s).width+36,y=H-(ls.length-i)*62-70;ctx.fillStyle='rgba(0,0,0,.72)';ctx.fillRect(W/2-w/2,y-27,w,54);ctx.fillStyle='#fff';ctx.fillText(s,W/2,y);});ctx.restore();}
// ---- HOOK ----
// ---- PART 1 ----
// ---- PART 2 ----
// ---- PART 3 ----
// ---- PART 4 ----
// ---- PART 5 ----
// ---- PART 6 ----

Object.assign(V,{pw1:['foot/v47/pw1.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],tc2:['foot/v47/tc2.mp4','T-72B3 tanks, Leningrad region (archive), Feb 2022 · Russian Ministry of Defence'],xa1:['foot/v47/xa1.mp4','Vladimir Putin, Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],pw5:['foot/v47/pw5.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],pw3:['foot/v47/pw3.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],pw7:['foot/v47/pw7.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],pw10:['foot/v47/pw10.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],tc5:['foot/v47/tc5.mp4','T-72B3 tanks, Leningrad region (archive), Feb 2022 · Russian Ministry of Defence'],sn2:['foot/v47/sn2.mp4','Russian motor rifles, winter exercise (archive), Jan 2021 · Russian Ministry of Defence'],bh3:['foot/v47/bh3.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bh4:['foot/v47/bh4.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bz1:['foot/v47/bz1.mp4','Andrei Belousov, Defence Ministry board, 17 Dec 2026 · Russian Embassy in Kazakhstan (official)'],bz2:['foot/v47/bz2.mp4','Andrei Belousov, Defence Ministry board, 17 Dec 2026 · Russian Embassy in Kazakhstan (official)'],bz5:['foot/v47/bz5.mp4','Andrei Belousov, Defence Ministry board, 17 Dec 2026 · Russian Embassy in Kazakhstan (official)'],tc8:['foot/v47/tc8.mp4','T-72B3 tanks, Leningrad region (archive), Feb 2022 · Russian Ministry of Defence'],rb1:['foot/v47/rb1.mp4','Russian military town construction (archive, illustrative), 2015 · Russia-1 via monitoring'],tf2:['foot/v47/tf2.mp4','Tank assembly, Uralvagonzavod (archive), May 2024 · Rostec via monitoring'],tf6:['foot/v47/tf6.mp4','Tank assembly, Uralvagonzavod (archive), May 2024 · Rostec via monitoring'],kb1:['foot/v47/kb1.mp4','Lithuanian border post near Kaliningrad (archive), Aug 2020 · Lithuanian State Border Guard'],kb4:['foot/v47/kb4.mp4','Lithuanian border post near Kaliningrad (archive), Aug 2020 · Lithuanian State Border Guard'],kx5:['foot/v47/kx5.mp4','Lithuania–Kaliningrad border at Kybartai, Oct 2026 · Delfi'],kx2:['foot/v47/kx2.mp4','Lithuania–Kaliningrad border at Kybartai, Oct 2026 · Delfi'],bh1:['foot/v47/bh1.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bh2:['foot/v47/bh2.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bh10:['foot/v47/bh10.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bh9:['foot/v47/bh9.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],pw4:['foot/v47/pw4.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],pw2:['foot/v47/pw2.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],pw8:['foot/v47/pw8.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bz4:['foot/v47/bz4.mp4','Andrei Belousov, Defence Ministry board, 17 Dec 2026 · Russian Embassy in Kazakhstan (official)'],bz3:['foot/v47/bz3.mp4','Andrei Belousov, Defence Ministry board, 17 Dec 2026 · Russian Embassy in Kazakhstan (official)'],bz6:['foot/v47/bz6.mp4','Andrei Belousov, Defence Ministry board, 17 Dec 2026 · Russian Embassy in Kazakhstan (official)'],bf6:['foot/v47/bf6.mp4','Baltic Fleet Navy Day parade, Baltiysk (archive), Jul 2020 · Russian Ministry of Defence'],bw5:['foot/v47/bw5.mp4','German 45th Armoured Brigade, exercise Freedom Shield 26, Lithuania, Dec 2026 · Bundeswehr'],lv1:['foot/v47/lv1.mp4','NATO multinational brigade, Latvia, Jun 2026 · Latvian Army'],lv3:['foot/v47/lv3.mp4','NATO multinational brigade, Latvia, Jun 2026 · Latvian Army'],lv4:['foot/v47/lv4.mp4','NATO multinational brigade, Latvia, Jun 2026 · Latvian Army'],bw4:['foot/v47/bw4.mp4','German 45th Armoured Brigade, exercise Freedom Shield 26, Lithuania, Dec 2026 · Bundeswehr'],bw9:['foot/v47/bw9.mp4','German 45th Armoured Brigade, exercise Freedom Shield 26, Lithuania, Dec 2026 · Bundeswehr'],bs2:['foot/v47/bs2.mp4','Bastion coastal missiles, Kotelny Island, Arctic (archive), Sep 2018 · Russian Ministry of Defence'],nt4:['foot/v47/nt4.mp4','NATO battlegroup in Estonia, Apr 2026 · NATO'],sf2:['foot/v47/sf2.mp4','S-400, Baltic Fleet, Kaliningrad region (archive), Aug 2020 · Russian Ministry of Defence'],is9:['foot/v47/is9.mp4','Iskander-M training, Kaliningrad region (archive), Aug 2020 · Russian Ministry of Defence'],bh7:['foot/v47/bh7.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bf2:['foot/v47/bf2.mp4','Baltic Fleet Navy Day parade, Baltiysk (archive), Jul 2020 · Russian Ministry of Defence'],bf4:['foot/v47/bf4.mp4','Baltic Fleet Navy Day parade, Baltiysk (archive), Jul 2020 · Russian Ministry of Defence'],bf9:['foot/v47/bf9.mp4','Baltic Fleet Navy Day parade, Baltiysk (archive), Jul 2020 · Russian Ministry of Defence'],bf10:['foot/v47/bf10.mp4','Baltic Fleet Navy Day parade, Baltiysk (archive), Jul 2020 · Russian Ministry of Defence'],ar2:['foot/v47/ar2.mp4','Northern Fleet motor rifles, Arctic (archive), Feb 2022 · Russian Ministry of Defence'],ar1:['foot/v47/ar1.mp4','Northern Fleet motor rifles, Arctic (archive), Feb 2022 · Russian Ministry of Defence'],ar4:['foot/v47/ar4.mp4','Northern Fleet motor rifles, Arctic (archive), Feb 2022 · Russian Ministry of Defence'],pw13:['foot/v47/pw13.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],pw9:['foot/v47/pw9.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],pw11:['foot/v47/pw11.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bh13:['foot/v47/bh13.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bh11:['foot/v47/bh11.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bh5:['foot/v47/bh5.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],pw12:['foot/v47/pw12.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],ua8:['foot/v47/ua8.mp4','U.S. Army live fire in Poland, Aug 2026 · U.S. Army Europe and Africa'],ph1:['foot/v47/ph1.mp4','Putin at the Defence Ministry board, 17 Dec 2026 · Kremlin.ru'],ph2:['foot/v47/ph2.mp4','Putin at the Defence Ministry board, 17 Dec 2026 · Kremlin.ru'],is5:['foot/v47/is5.mp4','Iskander-M training, Kaliningrad region (archive), Aug 2020 · Russian Ministry of Defence'],xb1:['foot/v47/xb1.mp4','Vladimir Putin, Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],bh8:['foot/v47/bh8.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bh6:['foot/v47/bh6.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bh12:['foot/v47/bh12.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],fn1:['foot/v47/fn1.mp4','Finland\'s eastern border fence (archive), Oct 2023 · Finnish Border Guard'],rb2:['foot/v47/rb2.mp4','Russian military town construction (archive, illustrative), 2015 · Russia-1 via monitoring'],fn5:['foot/v47/fn5.mp4','Finland\'s eastern border fence (archive), Oct 2023 · Finnish Border Guard'],fn3:['foot/v47/fn3.mp4','Finland\'s eastern border fence (archive), Oct 2023 · Finnish Border Guard'],fn10:['foot/v47/fn10.mp4','Finland\'s eastern border fence (archive), Oct 2023 · Finnish Border Guard'],tc11:['foot/v47/tc11.mp4','T-72B3 tanks, Leningrad region (archive), Feb 2022 · Russian Ministry of Defence'],tc9:['foot/v47/tc9.mp4','T-72B3 tanks, Leningrad region (archive), Feb 2022 · Russian Ministry of Defence'],sn5:['foot/v47/sn5.mp4','Russian motor rifles, winter exercise (archive), Jan 2021 · Russian Ministry of Defence'],fn6:['foot/v47/fn6.mp4','Finland\'s eastern border fence (archive), Oct 2023 · Finnish Border Guard'],fn9:['foot/v47/fn9.mp4','Finland\'s eastern border fence (archive), Oct 2023 · Finnish Border Guard'],fn4:['foot/v47/fn4.mp4','Finland\'s eastern border fence (archive), Oct 2023 · Finnish Border Guard'],fn8:['foot/v47/fn8.mp4','Finland\'s eastern border fence (archive), Oct 2023 · Finnish Border Guard'],tc10:['foot/v47/tc10.mp4','T-72B3 tanks, Leningrad region (archive), Feb 2022 · Russian Ministry of Defence'],tc12:['foot/v47/tc12.mp4','T-72B3 tanks, Leningrad region (archive), Feb 2022 · Russian Ministry of Defence'],sn3:['foot/v47/sn3.mp4','Russian motor rifles, winter exercise (archive), Jan 2021 · Russian Ministry of Defence'],tc3:['foot/v47/tc3.mp4','T-72B3 tanks, Leningrad region (archive), Feb 2022 · Russian Ministry of Defence'],tc4:['foot/v47/tc4.mp4','T-72B3 tanks, Leningrad region (archive), Feb 2022 · Russian Ministry of Defence'],fd2:['foot/v47/fd2.mp4','Finnish troops, exercise Karelian Sword 25 (archive), May 2025 · Finnish Defence Forces'],sn1:['foot/v47/sn1.mp4','Russian motor rifles, winter exercise (archive), Jan 2021 · Russian Ministry of Defence'],bs1:['foot/v47/bs1.mp4','Bastion coastal missiles, Kotelny Island, Arctic (archive), Sep 2018 · Russian Ministry of Defence'],fn7:['foot/v47/fn7.mp4','Finland\'s eastern border fence (archive), Oct 2023 · Finnish Border Guard'],ar9:['foot/v47/ar9.mp4','Northern Fleet motor rifles, Arctic (archive), Feb 2022 · Russian Ministry of Defence'],fd4:['foot/v47/fd4.mp4','Finnish troops, exercise Karelian Sword 25 (archive), May 2025 · Finnish Defence Forces'],fd6:['foot/v47/fd6.mp4','Finnish troops, exercise Karelian Sword 25 (archive), May 2025 · Finnish Defence Forces'],fd3:['foot/v47/fd3.mp4','Finnish troops, exercise Karelian Sword 25 (archive), May 2025 · Finnish Defence Forces'],fd1:['foot/v47/fd1.mp4','Finnish troops, exercise Karelian Sword 25 (archive), May 2025 · Finnish Defence Forces'],tf1:['foot/v47/tf1.mp4','Tank assembly, Uralvagonzavod (archive), May 2024 · Rostec via monitoring'],zd2:['foot/v47/zd2.mp4','Zapad-2025 joint exercise, Belarus (archive), Sep 2025 · VoenTV Belarus'],zp6:['foot/v47/zp6.mp4','Zapad-2025 joint exercise, Belarus (archive), Sep 2025 · VoenTV Belarus'],ya3:['foot/v47/ya3.mp4','Yars ICBM launchers on combat patrol (archive), Jul 2021 · Russian Ministry of Defence'],tf3:['foot/v47/tf3.mp4','Tank assembly, Uralvagonzavod (archive), May 2024 · Rostec via monitoring'],tf5:['foot/v47/tf5.mp4','Tank assembly, Uralvagonzavod (archive), May 2024 · Rostec via monitoring'],tf4:['foot/v47/tf4.mp4','Tank assembly, Uralvagonzavod (archive), May 2024 · Rostec via monitoring'],tf7:['foot/v47/tf7.mp4','Tank assembly, Uralvagonzavod (archive), May 2024 · Rostec via monitoring'],tf8:['foot/v47/tf8.mp4','Tank assembly, Uralvagonzavod (archive), May 2024 · Rostec via monitoring'],yl6:['foot/v47/yl6.mp4','Yars ICBM launch, Plesetsk (archive), Sep 2017 · Russian Ministry of Defence'],zd6:['foot/v47/zd6.mp4','Zapad-2025 joint exercise, Belarus (archive), Sep 2025 · VoenTV Belarus'],bl3:['foot/v47/bl3.mp4','Belarusian troops, Grodno region (archive), Sep 2025 · VoenTV Belarus'],zp1:['foot/v47/zp1.mp4','Zapad-2025 joint exercise, Belarus (archive), Sep 2025 · VoenTV Belarus'],zp2:['foot/v47/zp2.mp4','Zapad-2025 joint exercise, Belarus (archive), Sep 2025 · VoenTV Belarus'],zp4:['foot/v47/zp4.mp4','Zapad-2025 joint exercise, Belarus (archive), Sep 2025 · VoenTV Belarus'],zp3:['foot/v47/zp3.mp4','Zapad-2025 joint exercise, Belarus (archive), Sep 2025 · VoenTV Belarus'],zp7:['foot/v47/zp7.mp4','Zapad-2025 joint exercise, Belarus (archive), Sep 2025 · VoenTV Belarus'],ya1:['foot/v47/ya1.mp4','Yars ICBM launchers on combat patrol (archive), Jul 2021 · Russian Ministry of Defence'],ya5:['foot/v47/ya5.mp4','Yars ICBM launchers on combat patrol (archive), Jul 2021 · Russian Ministry of Defence'],ya9:['foot/v47/ya9.mp4','Yars ICBM launchers on combat patrol (archive), Jul 2021 · Russian Ministry of Defence'],yl3:['foot/v47/yl3.mp4','Yars ICBM launch, Plesetsk (archive), Sep 2017 · Russian Ministry of Defence'],yl5:['foot/v47/yl5.mp4','Yars ICBM launch, Plesetsk (archive), Sep 2017 · Russian Ministry of Defence'],yl2:['foot/v47/yl2.mp4','Yars ICBM launch, Plesetsk (archive), Sep 2017 · Russian Ministry of Defence'],is2:['foot/v47/is2.mp4','Iskander-M training, Kaliningrad region (archive), Aug 2020 · Russian Ministry of Defence'],is4:['foot/v47/is4.mp4','Iskander-M training, Kaliningrad region (archive), Aug 2020 · Russian Ministry of Defence'],is8:['foot/v47/is8.mp4','Iskander-M training, Kaliningrad region (archive), Aug 2020 · Russian Ministry of Defence'],is1:['foot/v47/is1.mp4','Iskander-M training, Kaliningrad region (archive), Aug 2020 · Russian Ministry of Defence'],zv1:['foot/v47/zv1.mp4','Volodymyr Zelensky, evening address, 10 Dec 2026 · Office of the President of Ukraine'],rf1:['foot/v47/rf1.mp4','Russian assault troops, Vovchansk area (archive), Dec 2025 · Russian Ministry of Defence'],kx4:['foot/v47/kx4.mp4','Lithuania–Kaliningrad border at Kybartai, Oct 2026 · Delfi'],fi1:['foot/v47/fi1.mp4','Finnish authorities board the cable-damage suspect ship Fitburg (archive), Dec 2025 · monitoring'],pt5:['foot/v47/pt5.mp4','Exercise Brave Boar 26 near Suwałki, Jun 2026 · TVP Wilno'],pt2:['foot/v47/pt2.mp4','Exercise Brave Boar 26 near Suwałki, Jun 2026 · TVP Wilno'],rz3:['foot/v47/rz3.mp4','Front line, Zaporizhzhia region (archive), Dec 2025 · Russian Ministry of Defence'],is6:['foot/v47/is6.mp4','Iskander-M training, Kaliningrad region (archive), Aug 2020 · Russian Ministry of Defence'],bf5:['foot/v47/bf5.mp4','Baltic Fleet Navy Day parade, Baltiysk (archive), Jul 2020 · Russian Ministry of Defence'],rz2:['foot/v47/rz2.mp4','Front line, Zaporizhzhia region (archive), Dec 2025 · Russian Ministry of Defence'],fi7:['foot/v47/fi7.mp4','Finnish authorities board the cable-damage suspect ship Fitburg (archive), Dec 2025 · monitoring'],pt3:['foot/v47/pt3.mp4','Exercise Brave Boar 26 near Suwałki, Jun 2026 · TVP Wilno'],pt8:['foot/v47/pt8.mp4','Exercise Brave Boar 26 near Suwałki, Jun 2026 · TVP Wilno'],bf8:['foot/v47/bf8.mp4','Baltic Fleet Navy Day parade, Baltiysk (archive), Jul 2020 · Russian Ministry of Defence'],bf12:['foot/v47/bf12.mp4','Baltic Fleet Navy Day parade, Baltiysk (archive), Jul 2020 · Russian Ministry of Defence'],fi5:['foot/v47/fi5.mp4','Finnish authorities board the cable-damage suspect ship Fitburg (archive), Dec 2025 · monitoring'],fi6:['foot/v47/fi6.mp4','Finnish authorities board the cable-damage suspect ship Fitburg (archive), Dec 2025 · monitoring'],fi3:['foot/v47/fi3.mp4','Finnish authorities board the cable-damage suspect ship Fitburg (archive), Dec 2025 · monitoring'],fi2:['foot/v47/fi2.mp4','Finnish authorities board the cable-damage suspect ship Fitburg (archive), Dec 2025 · monitoring'],fi4:['foot/v47/fi4.mp4','Finnish authorities board the cable-damage suspect ship Fitburg (archive), Dec 2025 · monitoring'],pt4:['foot/v47/pt4.mp4','Exercise Brave Boar 26 near Suwałki, Jun 2026 · TVP Wilno'],pt7:['foot/v47/pt7.mp4','Exercise Brave Boar 26 near Suwałki, Jun 2026 · TVP Wilno'],bf11:['foot/v47/bf11.mp4','Baltic Fleet Navy Day parade, Baltiysk (archive), Jul 2020 · Russian Ministry of Defence'],is7:['foot/v47/is7.mp4','Iskander-M training, Kaliningrad region (archive), Aug 2020 · Russian Ministry of Defence'],pt6:['foot/v47/pt6.mp4','Exercise Brave Boar 26 near Suwałki, Jun 2026 · TVP Wilno'],bf1:['foot/v47/bf1.mp4','Baltic Fleet Navy Day parade, Baltiysk (archive), Jul 2020 · Russian Ministry of Defence'],is3:['foot/v47/is3.mp4','Iskander-M training, Kaliningrad region (archive), Aug 2020 · Russian Ministry of Defence'],bf3:['foot/v47/bf3.mp4','Baltic Fleet Navy Day parade, Baltiysk (archive), Jul 2020 · Russian Ministry of Defence'],ua3:['foot/v47/ua3.mp4','U.S. Army live fire in Poland, Aug 2026 · U.S. Army Europe and Africa'],ua5:['foot/v47/ua5.mp4','U.S. Army live fire in Poland, Aug 2026 · U.S. Army Europe and Africa'],ua2:['foot/v47/ua2.mp4','U.S. Army live fire in Poland, Aug 2026 · U.S. Army Europe and Africa'],ua7:['foot/v47/ua7.mp4','U.S. Army live fire in Poland, Aug 2026 · U.S. Army Europe and Africa'],bw6:['foot/v47/bw6.mp4','German 45th Armoured Brigade, exercise Freedom Shield 26, Lithuania, Dec 2026 · Bundeswehr'],bw10:['foot/v47/bw10.mp4','German 45th Armoured Brigade, exercise Freedom Shield 26, Lithuania, Dec 2026 · Bundeswehr'],pa1:['foot/v47/pa1.mp4','Patriot air defence live fire (archive), Aug 2025 · U.S. Army / DVIDS'],pd6:['foot/v47/pd6.mp4','Polish 16th Division exercise Dzielny Dzik 26, Jul 2026 · Polska Zbrojna'],zn2:['foot/v47/zn2.mp4','Zelensky and Rutte at NATO HQ, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],zn7:['foot/v47/zn7.mp4','Zelensky and Rutte at NATO HQ, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],xd1:['foot/v47/xd1.mp4','Mark Rutte, NATO Secretary General, Brussels, 1 Dec 2026 · NATO'],nt3:['foot/v47/nt3.mp4','NATO battlegroup in Estonia, Apr 2026 · NATO'],lv6:['foot/v47/lv6.mp4','NATO multinational brigade, Latvia, Jun 2026 · Latvian Army'],lv5:['foot/v47/lv5.mp4','NATO multinational brigade, Latvia, Jun 2026 · Latvian Army'],pd9:['foot/v47/pd9.mp4','Polish 16th Division exercise Dzielny Dzik 26, Jul 2026 · Polska Zbrojna'],ua1:['foot/v47/ua1.mp4','U.S. Army live fire in Poland, Aug 2026 · U.S. Army Europe and Africa'],xe1:['foot/v47/xe1.mp4','Vladimir Putin, year-end news conference, Moscow, 10 Dec 2026 · Kremlin.ru'],pr1:['foot/v47/pr1.mp4','Putin\'s address, 24 Feb 2022 (archive) · Kremlin.ru'],lv8:['foot/v47/lv8.mp4','NATO multinational brigade, Latvia, Jun 2026 · Latvian Army'],ua10:['foot/v47/ua10.mp4','U.S. Army live fire in Poland, Aug 2026 · U.S. Army Europe and Africa'],tc7:['foot/v47/tc7.mp4','T-72B3 tanks, Leningrad region (archive), Feb 2022 · Russian Ministry of Defence'],sn6:['foot/v47/sn6.mp4','Russian motor rifles, winter exercise (archive), Jan 2021 · Russian Ministry of Defence'],ua9:['foot/v47/ua9.mp4','U.S. Army live fire in Poland, Aug 2026 · U.S. Army Europe and Africa'],zn1:['foot/v47/zn1.mp4','Zelensky and Rutte at NATO HQ, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],zn5:['foot/v47/zn5.mp4','Zelensky and Rutte at NATO HQ, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],zn6:['foot/v47/zn6.mp4','Zelensky and Rutte at NATO HQ, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],zn4:['foot/v47/zn4.mp4','Zelensky and Rutte at NATO HQ, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],pa2:['foot/v47/pa2.mp4','Patriot air defence live fire (archive), Aug 2025 · U.S. Army / DVIDS'],pa4:['foot/v47/pa4.mp4','Patriot air defence live fire (archive), Aug 2025 · U.S. Army / DVIDS'],lv7:['foot/v47/lv7.mp4','NATO multinational brigade, Latvia, Jun 2026 · Latvian Army'],bl7:['foot/v47/bl7.mp4','Belarusian troops, Grodno region (archive), Sep 2025 · VoenTV Belarus'],pd1:['foot/v47/pd1.mp4','Polish 16th Division exercise Dzielny Dzik 26, Jul 2026 · Polska Zbrojna'],pd8:['foot/v47/pd8.mp4','Polish 16th Division exercise Dzielny Dzik 26, Jul 2026 · Polska Zbrojna'],pd10:['foot/v47/pd10.mp4','Polish 16th Division exercise Dzielny Dzik 26, Jul 2026 · Polska Zbrojna'],bl1:['foot/v47/bl1.mp4','Belarusian troops, Grodno region (archive), Sep 2025 · VoenTV Belarus'],bl6:['foot/v47/bl6.mp4','Belarusian troops, Grodno region (archive), Sep 2025 · VoenTV Belarus'],bl5:['foot/v47/bl5.mp4','Belarusian troops, Grodno region (archive), Sep 2025 · VoenTV Belarus'],pd5:['foot/v47/pd5.mp4','Polish 16th Division exercise Dzielny Dzik 26, Jul 2026 · Polska Zbrojna'],pd7:['foot/v47/pd7.mp4','Polish 16th Division exercise Dzielny Dzik 26, Jul 2026 · Polska Zbrojna'],zp8:['foot/v47/zp8.mp4','Zapad-2025 joint exercise, Belarus (archive), Sep 2025 · VoenTV Belarus'],tc1:['foot/v47/tc1.mp4','T-72B3 tanks, Leningrad region (archive), Feb 2022 · Russian Ministry of Defence'],tc6:['foot/v47/tc6.mp4','T-72B3 tanks, Leningrad region (archive), Feb 2022 · Russian Ministry of Defence'],fd5:['foot/v47/fd5.mp4','Finnish troops, exercise Karelian Sword 25 (archive), May 2025 · Finnish Defence Forces']});
B('Putin Is Up To Something Big','pw1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('Russia Is Building Bases For New Units','tc2',0.1,(t,l,s)=>{dim(.08);});
B('We are forced to respond to this somehow.','xa1',0.1,(t,l,s)=>{dim(.08);sub2('"We are forced to respond to this somehow.','So we are forced to deploy the appropriate troops in the directions that threaten us."',t,s.t0+0.2);});
B('Vladimir Putin said that yesterday, in front of his entire military command.','pw5',0.1,(t,l,s)=>{dim(.08);});
B('in front of','pw3',0.1,(t,l,s)=>{dim(.08);});
B('And then he gave an order: prepare bases for new units.','pw7',0.1,(t,l,s)=>{dim(.08);});
B('for new units','pw10',0.1,(t,l,s)=>{dim(.08);});
B('He did not say how many troops.','tc5',0.1,(t,l,s)=>{dim(.08);});
B('He did not say where.','sn2',0.1,(t,l,s)=>{dim(.08);});
B('But the man sitting next to him did say when.','bh3',0.1,(t,l,s)=>{dim(.08);});
B('say when russia\'s','bh4',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s Defence Minister, Andrei Belousov, told the same meeting','bz1',0.1,(t,l,s)=>{dim(.08);});
B('told the same','bz2',0.1,(t,l,s)=>{dim(.08);});
B('for a large','bz5',0.1,(t,l,s)=>{dim(.08);});
S('And he put a date on it: around 2030.',[25,56,3.4,3.7],(t,l,s)=>{ru(t,s.t0);nato([PL_,LT_,LV_,EE_,FI_,DE_],t,s.t0+.2);bigLbl('2030',[40,58],t,s.t0+.6,{size:150});bottomTag('BELOUSOV: NATO PREPARING A "LARGE-SCALE WAR" · AROUND 2030',t,s.t0+1.4);},{sx:[[0,'whoosh_long',-20]]});
B('So Moscow says the West is coming.','tc8',0.1,(t,l,s)=>{dim(.08);});
B('Moscow is building places to put soldiers.','rb1',0.1,(t,l,s)=>{dim(.08);});
B('And Moscow is spending money it said it would not spend.','tf2',0.1,(t,l,s)=>{dim(.08);});
B('said it would','tf6',0.1,(t,l,s)=>{dim(.08);});
B('But one of Russia\'s neighbours looked at the same plans,','kb1',0.1,(t,l,s)=>{dim(.08);});
B('same plans on','kb4',0.1,(t,l,s)=>{dim(.08);});
B('and said something that changes the whole picture.','kx5',0.1,(t,l,s)=>{dim(.08);});
B('picture we\'ll get','kx2',0.1,(t,l,s)=>{dim(.08);});
B('First, what actually happened in that room.','bh1',0.1,(t,l,s)=>{dim(.08);});
B('On the seventeenth of December, Russia\'s Defence Ministry held its biggest meeting of the year,','bh2',0.1,(t,l,s)=>{dim(.08);tag('1 · INSIDE THE ROOM',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('ministry held its','bh10',0.1,(t,l,s)=>{dim(.08);});
B('year the end','bh9',0.1,(t,l,s)=>{dim(.08);});
B('Every top commander is there.','pw4',0.1,(t,l,s)=>{dim(.08);});
B('Putin always speaks.','pw2',0.1,(t,l,s)=>{dim(.08);});
B('And this year, the speech had a new edge.','pw8',0.1,(t,l,s)=>{dim(.08);});
B('Belousov went first.','bz4',0.1,(t,l,s)=>{dim(.08);});
B('He said NATO countries are','bz3',0.1,(t,l,s)=>{dim(.08);});
B('for a large','bz6',0.1,(t,l,s)=>{dim(.08);});
B('aim to inflict','bf6',0.1,(t,l,s)=>{dim(.08);});
B('strategic defeat on','bw5',0.1,(t,l,s)=>{dim(.08);});
S('He listed what he says NATO is doing.',[23,56,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.25});nato([EE_,LV_,LT_,PL_],t,s.t0+.2,{flags:['flag_ee','flag_lv','flag_lt','flag_pl']});[[25.6,58.8],[25.3,56.8],[24.0,55.2],[21.5,53.6]].forEach((p,i)=>icon3('flagw_tank',p,70,t,s.t0+.8+i*.3,{}));bottomTag('NEW DIVISIONS · MULTINATIONAL BRIGADES · "MOST ADVANCED WEAPONS"',t,s.t0+2.0);});
B('New divisions.','lv1',0.1,(t,l,s)=>{dim(.08);});
B('Multinational brigades close to Russia\'s borders.','lv3',0.1,(t,l,s)=>{dim(.08);});
B('to russia\'s borders','lv4',0.1,(t,l,s)=>{dim(.08);});
B('And those brigades, he said, will carry','bw4',0.1,(t,l,s)=>{dim(.08);});
B('most advanced weapons','bw9',0.1,(t,l,s)=>{dim(.08);});
B('Then came his answer.','bs2',0.1,(t,l,s)=>{dim(.08);});
B('belousov said calls','nt4',0.1,(t,l,s)=>{dim(.08);});
B('in combat capabilities','sf2',0.1,(t,l,s)=>{dim(.08);});
B('the areas most','is9',0.1,(t,l,s)=>{dim(.08);});
B('And he named two of those areas.','bh7',0.1,(t,l,s)=>{dim(.08);});
S('The first is Kaliningrad,',[21.5,54.6,6.4,6.8],(t,l,s)=>{nato([PL_,LT_],t,s.t0,{flags:['flag_pl','flag_lt']});ru(t,s.t0+.2);pin9(P9.kal,'KALININGRAD',t,s.t0+.6,RUC,{dy:-56});ring9(P9.kal,110,t,s.t0+1.0,RUC,{dash:[14,10]});bottomTag('"PREVENT A BLOCKADE OF THE KALININGRAD REGION"',t,s.t0+1.6);});
B('Belousov said Russia must be ready to prevent','bf2',0.1,(t,l,s)=>{dim(.08);});
B('blockade of the','bf4',0.1,(t,l,s)=>{dim(.08);});
B('to stop what','bf9',0.1,(t,l,s)=>{dim(.08);});
B('for an armed','bf10',0.1,(t,l,s)=>{dim(.08);});
S('The second is the Arctic.',[33,67.5,4.6,4.9],(t,l,s)=>{ru(t,s.t0);nato([NO_,FI_],t,s.t0+.2,{flags:['flag_no','flag_fi']});pin9(P9.mur,'MURMANSK · NORTHERN FLEET',t,s.t0+.7,RUC,{dy:-56});bottomTag('"NO FOREIGN TROOPS IN THE ARCTIC"',t,s.t0+1.5);});
B('He said Russia must stop any attempt to turn the far north into a theatre of war,','ar2',0.1,(t,l,s)=>{dim(.08);});
B('far north into','ar1',0.1,(t,l,s)=>{dim(.08);});
B('foreign troops from','ar4',0.1,(t,l,s)=>{dim(.08);});
B('Then it was Putin\'s turn.','pw13',0.1,(t,l,s)=>{dim(.08);});
B('Putin called the idea that Russia plans to attack NATO','pw9',0.1,(t,l,s)=>{dim(.08);});
B('nato nonsense he','pw11',0.1,(t,l,s)=>{dim(.08);});
B('He said European leaders say it to distract their own people','bh13',0.1,(t,l,s)=>{dim(.08);});
B('their own people','bh11',0.1,(t,l,s)=>{dim(.08);});
B('they created themselves','bh5',0.1,(t,l,s)=>{dim(.08);});
B('And then, in the same speech, he said Russia is','pw12',0.1,(t,l,s)=>{dim(.08);});
B('is forced to','ua8',0.1,(t,l,s)=>{dim(.08);});
B('He told his commanders to prepare bases for new units,','ph1',0.1,(t,l,s)=>{dim(.08);});
B('for new units','ph2',0.1,(t,l,s)=>{dim(.08);});
B('russia faces threats','is5',0.1,(t,l,s)=>{dim(.08);});
B('Russia is not going to attack anyone,','xb1',0.1,(t,l,s)=>{dim(.08);sub2('"Russia is not going to attack anyone, but it is ready','to repel any aggression against our country."',t,s.t0+0.2);});
B('So, on the same day: no plans to attack, and new bases for new troops.','bh8',0.1,(t,l,s)=>{dim(.08);});
B('attack and new','bh6',0.1,(t,l,s)=>{dim(.08);});
B('That is the first thing that should make you stop.','bh12',0.1,(t,l,s)=>{dim(.08);});
B('Here is the second.','fn1',0.1,(t,l,s)=>{dim(.08);tag('2 · THE BUILDING HAS STARTED',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Before Putin even spoke, the building had already started.','rb2',0.1,(t,l,s)=>{dim(.08);});
B('building had already','fn5',0.1,(t,l,s)=>{dim(.08);});
S('On the fourth of December, Reuters published satellite images from five Russian military sites.',[31.5,64,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.25});nato([FI_,NO_],t,s.t0+.1,{flags:['flag_fi','flag_no']});[[P9.kam,'KAMENKA'],[P9.ptz,'PETROZAVODSK'],[[34.6,61.6],''],[P9.nvil,''],[P9.kor,'KOLA']].forEach(([p,n],i)=>{pin9(p,n,t,s.t0+.6+i*.3,RUC,{dy:-50});ping(p,t,s.t0+.8+i*.3,RUC,40);});bottomTag('REUTERS · 4 DEC 2026 · 5 SITES: NEW BARRACKS, STORAGE, TRAINING GROUNDS',t,s.t0+2.2);});
B('They stretch from the Leningrad region, near Finland,','fn3',0.1,(t,l,s)=>{dim(.08);});
B('all the way','fn10',0.1,(t,l,s)=>{dim(.08);});
S('At every one of them, there is new construction.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sat2',t,s,'Kamenka training ground, Leningrad region, 5 Nov 2026 · Airbus DS via Reuters');});
B('New barracks.','tc11',0.1,(t,l,s)=>{dim(.08);});
B('New storage for equipment.','tc9',0.1,(t,l,s)=>{dim(.08);});
B('Bigger training grounds.','sn5',0.1,(t,l,s)=>{dim(.08);});
S('The biggest change is near a village called Novaya Vilga,',[32.6,62.1,6.6,7.0],(t,l,s)=>{ru(t,s.t0,{fa:.25});nato([FI_],t,s.t0+.1,{flags:['flag_fi']});pin9(P9.nvil,'NOVAYA VILGA',t,s.t0+.5,RUC,{dy:-56});ruler(P9.fib,P9.nvil,'≈170 KM',t,s.t0+1.1,YL);bottomTag('116 FOOTBALL FIELDS OF FOREST CLEARED · OCT 2025 – OCT 2026',t,s.t0+1.8);});
B('Between October 2025 and October 2026,','fn6',0.1,(t,l,s)=>{dim(.08);});
B('october 2026 an','fn9',0.1,(t,l,s)=>{dim(.08);});
B('of forest the','fn4',0.1,(t,l,s)=>{dim(.08);});
B('football fields was','fn8',0.1,(t,l,s)=>{dim(.08);});
B('In its place: a new military town, with housing for troops.','tc10',0.1,(t,l,s)=>{dim(.08);});
B('with housing for','tc12',0.1,(t,l,s)=>{dim(.08);});
S('Nearby, what analysts call Russia\'s largest equipment storage base near Finland has grown again.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_sat3',t,s,'Petrozavodsk storage base, Oct 2025 vs Oct 2026 · Planet Labs PBC via Reuters');});
S('Why there? Because when Finland joined NATO in 2023,',[29,63,4.3,4.6],(t,l,s)=>{ru(t,s.t0,{fa:.3});nato([FI_],t,s.t0+.2,{flags:['flag_fi'],fa:.55});neon([[28.0,69.0],[29.3,66.5],[30.0,64.0],[31.5,62.5],[28.5,60.6]],t,s.t0+.7,1.8,YL,{w:6});bigLbl('+1,300 KM',[25.5,64.5],t,s.t0+1.6,{size:90});bottomTag('NATO–RUSSIA LAND BORDER',t,s.t0+2.0);});
B('thousand three hundred kilometres russia\'s','sn3',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s answer was to rebuild an old military district,','tc3',0.1,(t,l,s)=>{dim(.08);});
B('district and start','tc4',0.1,(t,l,s)=>{dim(.08);});
B('So, put it together.','fd2',0.1,(t,l,s)=>{dim(.08);});
B('A new threat speech.','sn1',0.1,(t,l,s)=>{dim(.08);});
B('A new order for bases.','bs1',0.1,(t,l,s)=>{dim(.08);});
B('And new barracks already visible from space.','fn7',0.1,(t,l,s)=>{dim(.08);});
B('visible from space','ar9',0.1,(t,l,s)=>{dim(.08);});
B('If you want to know where those new units end up,','fd4',0.1,(t,l,s)=>{dim(.08);});
B('up and what','fd6',0.1,(t,l,s)=>{dim(.08);});
B('subscribe to northbound','fd3',0.1,(t,l,s)=>{dim(.08);});
B('story is only','fd1',0.1,(t,l,s)=>{dim(.08);});
B('Now, the money.','tf1',0.1,(t,l,s)=>{dim(.08);tag('3 · THE MONEY',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('A year ago, at this same meeting,','zd2',0.1,(t,l,s)=>{dim(.08);});
B('said russia was','zp6',0.1,(t,l,s)=>{dim(.08);});
B('percent of its','ya3',0.1,(t,l,s)=>{dim(.08);});
B('And he promised that number would not rise in 2026.','tf3',0.1,(t,l,s)=>{dim(.08);});
B('2026 it might','tf5',0.1,(t,l,s)=>{dim(.08);});
S('This year, he gave a new figure. Eight percent.',[60,60,2.8,3.0],(t,l,s)=>{ru(t,s.t0,{fa:.2});bigLbl('7.3% → 8%',[60,61],t,s.t0+.4,{size:130});bottomTag('MILITARY SPENDING · SHARE OF GDP (BELOUSOV)',t,s.t0+1.2);});
B('Reuters ran the numbers from Belousov\'s own figures.','tf4',0.1,(t,l,s)=>{dim(.08);});
B('belousov\'s own figures','tf7',0.1,(t,l,s)=>{dim(.08);});
S('Its calculation: Russia is spending around fifty-four percent more on its military this year than it originally budgeted.',[60,60,2.8,3.0],(t,l,s)=>{ru(t,s.t0,{fa:.25});bigLbl('+54%',[55,60],t,s.t0+.4,{size:150});bottomTag('VS ORIGINAL 2026 BUDGET · REUTERS CALCULATION',t,s.t0+1.0);});
B('And next year, it goes higher.','tf8',0.1,(t,l,s)=>{dim(.08);});
B('In September, Reuters saw Russia\'s draft budget for 2027:','yl6',0.1,(t,l,s)=>{dim(.08);});
B('draft budget for','zd6',0.1,(t,l,s)=>{dim(.08);});
S('seventeen point one trillion roubles for defence.',[60,60,2.8,3.0],(t,l,s)=>{ru(t,s.t0,{fa:.25});bigLbl('₽17.1 TRILLION',[55,61],t,s.t0+.3,{size:110});bottomTag('2027 DEFENCE BUDGET ≈ $200 BN · HIGHEST SINCE 2022',t,s.t0+1.0);});
B('of ukraine began and that','bl3',0.1,(t,l,s)=>{dim(.08);});
B('And that is just the money.','zp1',0.1,(t,l,s)=>{dim(.08);});
B('Putin also announced the training plan for next year:','zp2',0.1,(t,l,s)=>{dim(.08);});
B('year more than','zp4',0.1,(t,l,s)=>{dim(.08);});
B('exercises command drills','zp3',0.1,(t,l,s)=>{dim(.08);});
B('deployments in 2027','zp7',0.1,(t,l,s)=>{dim(.08);});
S('Among them, joint exercises with Belarus,',[25,54,5.2,5.5],(t,l,s)=>{liftId(BY_,t,s.t0,RUC,{h:6,fa:.45,lw:2,flag:'flag_by'});ru(t,s.t0+.1,{fa:.25});nato([PL_,LT_,LV_],t,s.t0+.2,{flags:['flag_pl','flag_lt','flag_lv']});pin9(P9.min,'MINSK',t,s.t0+.6,RUC,{dy:-50});bottomTag('560+ EXERCISES & DRILLS PLANNED FOR 2027',t,s.t0+1.4);});
B('He also ordered the modernisation of Russia\'s strategic nuclear forces','ya1',0.1,(t,l,s)=>{dim(.08);});
B('russia\'s strategic nuclear','ya5',0.1,(t,l,s)=>{dim(.08);});
B('to continue on','ya9',0.1,(t,l,s)=>{dim(.08);});
B('So, is Putin preparing for war with NATO?','yl3',0.1,(t,l,s)=>{dim(.08);chip('THE TWIST',0,330,t,s.t0+0.4,C.amber);});
B('This is where it gets more complicated.','yl5',0.1,(t,l,s)=>{dim(.08);});
B('more interesting remember','yl2',0.1,(t,l,s)=>{dim(.08);});
S('Remember Kaliningrad.',[21.5,54.6,6.4,6.8],(t,l,s)=>{nato([PL_,LT_],t,s.t0,{flags:['flag_pl','flag_lt']});ru(t,s.t0+.1);pin9(P9.kal,'KALININGRAD',t,s.t0+.5,RUC,{dy:-56});bottomTag('PUTIN, 10 DEC: "STRENGTHEN" KALININGRAD\'S DEFENCES',t,s.t0+1.2);});
B('That is the place Belousov says Russia must defend from a NATO','is2',0.1,(t,l,s)=>{dim(.08);});
B('from a nato','is4',0.1,(t,l,s)=>{dim(.08);});
B('week earlier on','is8',0.1,(t,l,s)=>{dim(.08);});
B('promised to strengthen','is1',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s president, Volodymyr Zelensky,','zv1',0.1,(t,l,s)=>{dim(.08);});
S('has warned that Putin wants to put forty thousand troops there.',[21.5,54.6,6.4,6.8],(t,l,s)=>{nato([PL_,LT_],t,s.t0,{fa:.35});ru(t,s.t0);pin9(P9.kal,'KALININGRAD',t,s.t0+.3,RUC,{dy:-56});bigLbl('40,000?',[20.6,55.25],t,s.t0+.6,{size:110});bottomTag('ZELENSKY / UKRAINIAN INTELLIGENCE CLAIM',t,s.t0+1.2);});
S('But on the same day as the Moscow meeting, Lithuania\'s foreign minister, Kęstutis Budrys,',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_bud',t,s,'Kęstutis Budrys, Lithuanian Foreign Minister, Dec 2026 · NATO');});
S('Lithuania borders Kaliningrad.',[22.6,55.0,6.6,7.0],(t,l,s)=>{nato([LT_,PL_],t,s.t0,{flags:['flag_lt','flag_pl']});ru(t,s.t0+.1);pin9(P9.kal,'KALININGRAD',t,s.t0+.4,RUC,{dy:-56});pin9(P9.vil,'VILNIUS',t,s.t0+.7,NB,{dy:-50});neon([[21.3,55.3],[22.1,55.0],[22.8,54.4]],t,s.t0+.9,1.2,YL,{w:6});bottomTag('LITHUANIA–KALININGRAD BORDER',t,s.t0+1.4);});
B('It watches it every day.','rf1',0.1,(t,l,s)=>{dim(.08);});
B('Budrys said Russia is preparing facilities in Kaliningrad','kx4',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('FACILITIES: YES · FORCES: NOT YET',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('kaliningrad to house','fi1',0.1,(t,l,s)=>{dim(.08);});
B('troops but right','pt5',0.1,(t,l,s)=>{dim(.08);});
B('does not have','pt2',0.1,(t,l,s)=>{dim(.08);});
B('That is the number that changes the picture.','rz3',0.1,(t,l,s)=>{dim(.08);});
B('Not how many soldiers are in Kaliningrad.','is6',0.1,(t,l,s)=>{dim(.08);});
B('How many are not.','bf5',0.1,(t,l,s)=>{dim(.08);});
S('Russia is building the rooms.',[28,52.5,4.4,4.7],(t,l,s)=>{ru(t,s.t0,{fa:.3});liftId(UA_,t,s.t0+.1,YL,{h:5,fa:.4,lw:2,flag:'flag_ua'});nato([PL_,LT_],t,s.t0+.1,{fa:.3});pin9(P9.kal,'ROOMS',t,s.t0+.5,RUC,{dy:-50});pin9(P9.kh,'SOLDIERS',t,s.t0+1.2,RUC,{dy:-50});neon([P9.kh,[30,53.5],P9.kal],t,s.t0+1.6,1.6,RUC,{w:4,dash:[12,10]});bottomTag('THE FORCES ARE STILL TIED DOWN IN UKRAINE',t,s.t0+2.3);});
B('And that tells you what these bases really are.','rz2',0.1,(t,l,s)=>{dim(.08);});
B('not an army','fi7',0.1,(t,l,s)=>{dim(.08);});
B('A place for an army that Russia plans to have later.','pt3',0.1,(t,l,s)=>{dim(.08);});
B('plans to have','pt8',0.1,(t,l,s)=>{dim(.08);});
B('After the war in Ukraine.','bf8',0.1,(t,l,s)=>{dim(.08);});
B('or after a','bf12',0.1,(t,l,s)=>{dim(.08);});
B('That is exactly why European officials are taking this seriously,','fi5',0.1,(t,l,s)=>{dim(.08);});
B('are taking this','fi6',0.1,(t,l,s)=>{dim(.08);});
B('even if nothing','fi3',0.1,(t,l,s)=>{dim(.08);});
B('On the fifteenth of December, Bloomberg reported','fi2',0.1,(t,l,s)=>{dim(.08);});
B('reported what european','fi4',0.1,(t,l,s)=>{dim(.08);});
B('are telling their','pt4',0.1,(t,l,s)=>{dim(.08);});
B('Most of northern Europe agrees on two things.','pt7',0.1,(t,l,s)=>{dim(.08);});
B('things first russia','bf11',0.1,(t,l,s)=>{dim(.08);});
B('its hybrid attacks','is7',0.1,(t,l,s)=>{dim(.08);});
B('sabotage arson and','pt6',0.1,(t,l,s)=>{dim(.08);});
B('and it could','bf1',0.1,(t,l,s)=>{dim(.08);});
B('Second, they see no signs yet that Russia is preparing a conventional military attack.','is3',0.1,(t,l,s)=>{dim(.08);});
B('preparing a conventional','bf3',0.1,(t,l,s)=>{dim(.08);});
B('Not yet.','bf6',0.1,(t,l,s)=>{dim(.08);});
B('Because there is another side to this,','ua3',0.1,(t,l,s)=>{dim(.08);tag('4 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('it deserves a','ua5',0.1,(t,l,s)=>{dim(.08);});
B('From Moscow\'s point of view, NATO is the one that moved.','ua2',0.1,(t,l,s)=>{dim(.08);});
B('nato is the','ua7',0.1,(t,l,s)=>{dim(.08);});
S('Finland and Sweden joined.',[20,62,3.9,4.2],(t,l,s)=>{nato([FI_,SE_],t,s.t0,{flags:['flag_fi','flag_se'],fa:.55});ru(t,s.t0+.2,{fa:.25});bottomTag('FINLAND APR 2023 · SWEDEN MAR 2024',t,s.t0+1.0);});
S('New brigades are going to Lithuania.',[24.4,54.8,6.6,7.0],(t,l,s)=>{nato([LT_],t,s.t0,{flags:['flag_lt']});ru(t,s.t0+.1,{fa:.25});liftId(BY_,t,s.t0+.1,RUC,{h:5,fa:.3,lw:2});pin9(P9.rud,'RŪDNINKAI · GERMAN BRIGADE',t,s.t0+.5,NB,{dy:-56});icon3('flagw_tank',P9.rud,80,t,s.t0+.9,{});bottomTag('45TH ARMOURED BRIGADE · ~4,800 TROOPS BY 2027',t,s.t0+1.4);});
B('Germany is stationing a permanent armoured brigade in Lithuania,','bw6',0.1,(t,l,s)=>{dim(.08);});
B('in lithuania its','bw10',0.1,(t,l,s)=>{dim(.08);});
B('since the second','pa1',0.1,(t,l,s)=>{dim(.08);});
B('Moscow says it is only responding.','pd6',0.1,(t,l,s)=>{dim(.08);});
B('NATO\'s Secretary General, Mark Rutte,','zn2',0.1,(t,l,s)=>{dim(.08);});
B('alliance has no','zn7',0.1,(t,l,s)=>{dim(.08);});
B('So I say again, NATO is a defensive alliance.','xd1',0.1,(t,l,s)=>{dim(.08);});
B('And on the seventh of December, he ruled out any deal','nt3',0.1,(t,l,s)=>{dim(.08);});
B('out any deal','lv6',0.1,(t,l,s)=>{dim(.08);});
B('europe as part','lv5',0.1,(t,l,s)=>{dim(.08);});
B('And Putin\'s own words deserve some caution.','pd9',0.1,(t,l,s)=>{dim(.08);});
B('At his news conference on the tenth of December,','ua1',0.1,(t,l,s)=>{dim(.08);});
B('if Europe really fears an attack from Russia,','xe1',0.1,(t,l,s)=>{dim(.08);sub2('"…if Europe really fears an attack from Russia —','which we are not planning, and have never planned."',t,s.t0+0.2);});
B('But in the weeks before February 2022,','pr1',0.1,(t,l,s)=>{dim(.08);});
B('2022 he also','lv8',0.1,(t,l,s)=>{dim(.08);});
B('russia would attack','ua10',0.1,(t,l,s)=>{dim(.08);});
B('So both things can be true.','tc7',0.1,(t,l,s)=>{dim(.08);});
B('Russia may not want a war with NATO now.','sn6',0.1,(t,l,s)=>{dim(.08);});
B('And it may still be building the bases it would need for one later.','ua9',0.1,(t,l,s)=>{dim(.08);});
B('need for one','zn1',0.1,(t,l,s)=>{dim(.08);});
B('On the same day as the Moscow meeting,','zn5',0.1,(t,l,s)=>{dim(.08);});
B('was at nato','zn6',0.1,(t,l,s)=>{dim(.08);});
B('asking for one thing:','zn4',0.1,(t,l,s)=>{dim(.08);});
B('faster deliveries of Patriot missiles','pa2',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine is still the war that is actually happening.','pa4',0.1,(t,l,s)=>{dim(.08);});
B('is actually happening','lv7',0.1,(t,l,s)=>{dim(.08);});
B('So here are three signals to watch.','bl7',0.1,(t,l,s)=>{dim(.08);tag('5 · THREE SIGNALS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('First: the Kaliningrad numbers.',[21.5,54.6,6.4,6.8],(t,l,s)=>{nato([PL_,LT_],t,s.t0,{flags:['flag_pl','flag_lt']});ru(t,s.t0+.1);pin9(P9.kal,'WATCH: TROOPS ARRIVING?',t,s.t0+.4,RUC,{dy:-56});ring9(P9.kal,90,t,s.t0+.8,YL,{dash:[12,10]});});
B('If Lithuania or Poland start reporting that new troops are actually arriving,','pd1',0.1,(t,l,s)=>{dim(.08);});
B('are actually arriving','pd8',0.1,(t,l,s)=>{dim(.08);});
B('then the picture','pd10',0.1,(t,l,s)=>{dim(.08);});
S('Second: the Belarus exercises.',[23.6,54.2,6.5,6.9],(t,l,s)=>{nato([PL_,LT_],t,s.t0,{flags:['flag_pl','flag_lt']});ru(t,s.t0+.1);liftId(BY_,t,s.t0+.1,RUC,{h:6,fa:.45,lw:2,flag:'flag_by'});pin9(P9.suw,'SUWAŁKI GAP',t,s.t0+.6,YL,{dy:-56});ruler([22.8,54.75],[23.6,53.95],'≈65 KM',t,s.t0+1.1,YL);bottomTag('THE ONLY LAND LINK TO THE BALTIC STATES',t,s.t0+1.8);});
B('Russia has announced joint drills with Belarus next year.','bl1',0.1,(t,l,s)=>{dim(.08);});
B('next year watch','bl6',0.1,(t,l,s)=>{dim(.08);});
B('and how close','bl5',0.1,(t,l,s)=>{dim(.08);});
B('the narrow strip','pd5',0.1,(t,l,s)=>{dim(.08);});
B('to the rest','pd7',0.1,(t,l,s)=>{dim(.08);});
S('And third: a ceasefire in Ukraine.',[30,52,4.0,4.3],(t,l,s)=>{liftId(UA_,t,s.t0,YL,{h:5,fa:.45,lw:2,flag:'flag_ua'});ru(t,s.t0+.1,{fa:.3});nato([PL_,LT_,LV_,EE_,FI_],t,s.t0+.2,{fa:.3});neon([[37.5,48.8],[33,53.5],P9.kal],t,s.t0+.8,1.4,RUC,{w:4,dash:[12,10]});neon([[37.5,48.8],[33,58],[29,62]],t,s.t0+1.2,1.4,RUC,{w:4,dash:[12,10]});bottomTag('IF THE WAR STOPS, THE TROOPS ARE FREE TO MOVE',t,s.t0+2.0);});
B('Many analysts say the same thing.','zp8',0.1,(t,l,s)=>{dim(.08);});
B('for nato grows','rz3',0.1,(t,l,s)=>{dim(.08);});
B('longer tied down','rz2',0.1,(t,l,s)=>{dim(.08);});
B('If the fighting stops, these new bases will not stay empty for long.','tc1',0.1,(t,l,s)=>{dim(.08);});
B('will not stay','tc6',0.1,(t,l,s)=>{dim(.08);});
B('Putin says Russia is only responding.','pw4',0.1,(t,l,s)=>{dim(.08);});
B('Belousov says NATO is coming in 2030.','bz6',0.1,(t,l,s)=>{dim(.08);});
B('coming in 2030','bz2',0.1,(t,l,s)=>{dim(.08);});
B('And Russia is clearing forests to build the barracks.','fd5',0.1,(t,l,s)=>{dim(.08);});
B('build the barracks','fd2',0.1,(t,l,s)=>{dim(.08);});
B('So here is my question for you.','pd7',0.1,(t,l,s)=>{dim(.08);});
B('Is Russia preparing for war with NATO,','tc6',0.1,(t,l,s)=>{dim(.08);});
B('or preparing to','tc11',0.1,(t,l,s)=>{dim(.08);});
B('it is stuck','tc2',0.1,(t,l,s)=>{dim(.08);});
B('Tell me in the comments.','bl3',2.06,(t,l,s)=>{dim(.08);});
B('And if you want the update the moment new troops show up in Kaliningrad,','kb4',0.1,(t,l,s)=>{dim(.08);});
B('in kaliningrad subscribe','kb1',0.1,(t,l,s)=>{dim(.08);});
