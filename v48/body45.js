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

function sub2(l1,l2,t,t0){if(t<t0)return;ctx.save();ctx.globalAlpha=A(t,t0,.25);ctx.font='600 40px Oswald';ctx.textAlign='center';ctx.textBaseline='middle';const ls=l2?[l1,l2]:[l1];ls.forEach((s,i)=>{const w=ctx.measureText(s).width+36,y=H-(ls.length-i)*62-70;ctx.fillStyle='rgba(0,0,0,.72)';ctx.fillRect(W/2-w/2,y-27,w,54);ctx.fillStyle='#fff';ctx.fillText(s,W/2,y);});ctx.restore();}
// ======================= NB30 MAPS — KERCH / SULINA / KAMERTON =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',GR='#9aa4b2',RU_='643',UA_='804',RO_='642',BG_='100',TR_='792',MD_='498',BY_='112';
Object.assign(P9,{krb:[36.55,45.30],ker:[36.47,45.36],tam:[36.72,45.21],sul:[29.65,45.16],cst:[28.65,44.17],fet:[27.83,44.38],ilsk:[38.57,44.84],pak:[38.17,46.05],kir:[30.99,59.87],bry:[34.36,53.24],lvi:[24.03,49.84],lut:[25.33,50.75],uzh:[22.30,48.62],kyv:[30.52,50.45],syn:[35.52,48.32],lym:[37.80,48.99],sev:[33.52,44.6],mos:[37.62,55.75],pry:[36.05,45.30],kam:[45.75,48.57]});
function ru(t,t0,o={}){liftId(RU_,t,t0,o.col||RUC,{h:6,fa:o.fa??.35,lw:2,flag:o.flag});}
function ua(t,t0,o={}){liftId(UA_,t,t0,o.col||YL,{h:5,fa:o.fa??.4,lw:2,flag:o.flag});}
function ro(t,t0,o={}){liftId(RO_,t,t0,o.col||NB,{h:6,fa:o.fa??.5,lw:3,flag:o.flag});}
function ringKm(ll,km,t,t0,col,o={}){const a=pr(ll),b=pr([ll[0],ll[1]+km/111]);ring9(ll,Math.hypot(a[0]-b[0],a[1]-b[1]),t,t0,col,o);}
function bottomTag(s,t,t0){if(t>t0)tagLbl(s,W/2,H-150,YL,A(t,t0,.3));}
function bm(ll,t,t0){const p=pr(ll);boom(p[0],p[1],t,t0);}
const BRIDGE=[[36.47,45.30],[36.55,45.30],[36.63,45.27],[36.72,45.21]];
// ---- HOOK ----
// ---- PART 1 ----
// ---- PART 2 ----
// ---- PART 3 ----
// ---- PART 4 ----

Object.assign(V,{ks1:['foot/v48/ks1.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Ukrainian official video'],ks6:['foot/v48/ks6.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Ukrainian official video'],f61:['foot/v48/f61.mp4','Romanian F-16s, Borcea air base (archive), Mar 2026 · Romanian MoD / Observatorul Militar'],is1:['foot/v48/is1.mp4','Iskander-M launch (archive), Jun 2017 · Russian Ministry of Defence'],ks2:['foot/v48/ks2.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Ukrainian official video'],ks3:['foot/v48/ks3.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Ukrainian official video'],f11:['foot/v48/f11.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],f37:['foot/v48/f37.mp4','Romanian F-16s on NATO air policing (archive), Aug 2023 · Romanian Army'],f21:['foot/v48/f21.mp4','Romanian F-16s on NATO air policing (archive), Jun 2023 · NATO'],sh1:['foot/v48/sh1.mp4','Tanker Oris Sofi after drone strike, off Sulina, 18 Dec 2026 · ARSVOM via Cuget Liber'],sh4:['foot/v48/sh4.mp4','Tanker Oris Sofi after drone strike, off Sulina, 18 Dec 2026 · ARSVOM via Cuget Liber'],sh3:['foot/v48/sh3.mp4','Tanker Oris Sofi after drone strike, off Sulina, 18 Dec 2026 · ARSVOM via Cuget Liber'],ty2:['foot/v48/ty2.mp4','NATO jets on Black Sea air policing from Romania (archive), Oct 2025 · NATO / DVIDS'],ia1:['foot/v48/ia1.mp4','Iskander-M launch (archive), Oct 2020 · Russian Ministry of Defence'],ia7:['foot/v48/ia7.mp4','Iskander-M launch (archive), Oct 2020 · Russian Ministry of Defence'],ia8:['foot/v48/ia8.mp4','Iskander-M launch (archive), Oct 2020 · Russian Ministry of Defence'],ia2:['foot/v48/ia2.mp4','Iskander-M launch (archive), Oct 2020 · Russian Ministry of Defence'],dc1:['foot/v48/dc1.mp4','Aftermath of Russian strike, Cherkasy, 19 Dec 2026 · DSNS Ukraine'],dc6:['foot/v48/dc6.mp4','Aftermath of Russian strike, Cherkasy, 19 Dec 2026 · DSNS Ukraine'],pf1:['foot/v48/pf1.mp4','Russian missile workshop (archive, illustrative), Jul 2018 · Russian Ministry of Defence'],pf3:['foot/v48/pf3.mp4','Russian missile workshop (archive, illustrative), Jul 2018 · Russian Ministry of Defence'],ib1:['foot/v48/ib1.mp4','Iskander-M launches (archive), Sep 2019 · Russian Ministry of Defence'],ib5:['foot/v48/ib5.mp4','Iskander-M launches (archive), Sep 2019 · Russian Ministry of Defence'],ks4:['foot/v48/ks4.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Ukrainian official video'],ks5:['foot/v48/ks5.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Ukrainian official video'],kt1:['foot/v48/kt1.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Ukrainian official video'],kt2:['foot/v48/kt2.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Ukrainian official video'],kq1:['foot/v48/kq1.mp4','Train on the Crimean Bridge (archive), Oct 2019 · Russian official video'],kq3:['foot/v48/kq3.mp4','Train on the Crimean Bridge (archive), Oct 2019 · Russian official video'],xc1:['foot/v48/xc1.mp4','Crimean Bridge road deck (archive), 2021 · FlykitRu, CC BY 3.0'],xc4:['foot/v48/xc4.mp4','Crimean Bridge road deck (archive), 2021 · FlykitRu, CC BY 3.0'],xc6:['foot/v48/xc6.mp4','Crimean Bridge road deck (archive), 2021 · FlykitRu, CC BY 3.0'],xc2:['foot/v48/xc2.mp4','Crimean Bridge road deck (archive), 2021 · FlykitRu, CC BY 3.0'],xb1:['foot/v48/xb1.mp4','Crimean Bridge from above (archive), Mar 2019 · Russian official video'],xb8:['foot/v48/xb8.mp4','Crimean Bridge from above (archive), Mar 2019 · Russian official video'],kc1:['foot/v48/kc1.mp4','Explosion in Kerch, 18 Dec 2026, about 03:30 · CCTV via falconintel (monitoring)'],kc3:['foot/v48/kc3.mp4','Explosion in Kerch, 18 Dec 2026, about 03:30 · CCTV via falconintel (monitoring)'],kc2:['foot/v48/kc2.mp4','Explosion in Kerch, 18 Dec 2026, about 03:30 · CCTV via falconintel (monitoring)'],kc4:['foot/v48/kc4.mp4','Explosion in Kerch, 18 Dec 2026, about 03:30 · CCTV via falconintel (monitoring)'],xb2:['foot/v48/xb2.mp4','Crimean Bridge from above (archive), Mar 2019 · Russian official video'],xb7:['foot/v48/xb7.mp4','Crimean Bridge from above (archive), Mar 2019 · Russian official video'],xb6:['foot/v48/xb6.mp4','Crimean Bridge from above (archive), Mar 2019 · Russian official video'],kr1:['foot/v48/kr1.mp4','Rail line on the Crimean Bridge (archive), Dec 2019 · Russian official video'],kr7:['foot/v48/kr7.mp4','Rail line on the Crimean Bridge (archive), Dec 2019 · Russian official video'],kr9:['foot/v48/kr9.mp4','Rail line on the Crimean Bridge (archive), Dec 2019 · Russian official video'],kq2:['foot/v48/kq2.mp4','Train on the Crimean Bridge (archive), Oct 2019 · Russian official video'],kq4:['foot/v48/kq4.mp4','Train on the Crimean Bridge (archive), Oct 2019 · Russian official video'],kr2:['foot/v48/kr2.mp4','Rail line on the Crimean Bridge (archive), Dec 2019 · Russian official video'],kr8:['foot/v48/kr8.mp4','Rail line on the Crimean Bridge (archive), Dec 2019 · Russian official video'],xc3:['foot/v48/xc3.mp4','Crimean Bridge road deck (archive), 2021 · FlykitRu, CC BY 3.0'],xc9:['foot/v48/xc9.mp4','Crimean Bridge road deck (archive), 2021 · FlykitRu, CC BY 3.0'],ke1:['foot/v48/ke1.mp4','Flash near the Crimean Bridge, Kerch, 20 Dec 2026, 00:16 · CCTV via falconintel (monitoring, claimed hit)'],ke2:['foot/v48/ke2.mp4','Flash near the Crimean Bridge, Kerch, 20 Dec 2026, 00:16 · CCTV via falconintel (monitoring, claimed hit)'],kd2:['foot/v48/kd2.mp4','Blasts and air defence fire in Kerch, 20 Dec 2026 · falconintel (monitoring)'],kd1:['foot/v48/kd1.mp4','Blasts and air defence fire in Kerch, 20 Dec 2026 · falconintel (monitoring)'],kd3:['foot/v48/kd3.mp4','Blasts and air defence fire in Kerch, 20 Dec 2026 · falconintel (monitoring)'],xc5:['foot/v48/xc5.mp4','Crimean Bridge road deck (archive), 2021 · FlykitRu, CC BY 3.0'],kd4:['foot/v48/kd4.mp4','Blasts and air defence fire in Kerch, 20 Dec 2026 · falconintel (monitoring)'],kr4:['foot/v48/kr4.mp4','Rail line on the Crimean Bridge (archive), Dec 2019 · Russian official video'],xc12:['foot/v48/xc12.mp4','Crimean Bridge road deck (archive), 2021 · FlykitRu, CC BY 3.0'],kr6:['foot/v48/kr6.mp4','Rail line on the Crimean Bridge (archive), Dec 2019 · Russian official video'],xc10:['foot/v48/xc10.mp4','Crimean Bridge road deck (archive), 2021 · FlykitRu, CC BY 3.0'],xc8:['foot/v48/xc8.mp4','Crimean Bridge road deck (archive), 2021 · FlykitRu, CC BY 3.0'],kr5:['foot/v48/kr5.mp4','Rail line on the Crimean Bridge (archive), Dec 2019 · Russian official video'],xc11:['foot/v48/xc11.mp4','Crimean Bridge road deck (archive), 2021 · FlykitRu, CC BY 3.0'],xc7:['foot/v48/xc7.mp4','Crimean Bridge road deck (archive), 2021 · FlykitRu, CC BY 3.0'],xb5:['foot/v48/xb5.mp4','Crimean Bridge from above (archive), Mar 2019 · Russian official video'],xb4:['foot/v48/xb4.mp4','Crimean Bridge from above (archive), Mar 2019 · Russian official video'],xb3:['foot/v48/xb3.mp4','Crimean Bridge from above (archive), Mar 2019 · Russian official video'],pf5:['foot/v48/pf5.mp4','Russian missile workshop (archive, illustrative), Jul 2018 · Russian Ministry of Defence'],pf2:['foot/v48/pf2.mp4','Russian missile workshop (archive, illustrative), Jul 2018 · Russian Ministry of Defence'],pf9:['foot/v48/pf9.mp4','Russian missile workshop (archive, illustrative), Jul 2018 · Russian Ministry of Defence'],pf7:['foot/v48/pf7.mp4','Russian missile workshop (archive, illustrative), Jul 2018 · Russian Ministry of Defence'],is2:['foot/v48/is2.mp4','Iskander-M launch (archive), Jun 2017 · Russian Ministry of Defence'],is9:['foot/v48/is9.mp4','Iskander-M launch (archive), Jun 2017 · Russian Ministry of Defence'],ya1:['foot/v48/ya1.mp4','Yars ICBM loaded into silo (archive), Jan 2021 · Russian Ministry of Defence'],ya3:['foot/v48/ya3.mp4','Yars ICBM loaded into silo (archive), Jan 2021 · Russian Ministry of Defence'],ya5:['foot/v48/ya5.mp4','Yars ICBM loaded into silo (archive), Jan 2021 · Russian Ministry of Defence'],is10:['foot/v48/is10.mp4','Iskander-M launch (archive), Jun 2017 · Russian Ministry of Defence'],is5:['foot/v48/is5.mp4','Iskander-M launch (archive), Jun 2017 · Russian Ministry of Defence'],ty1:['foot/v48/ty1.mp4','NATO jets on Black Sea air policing from Romania (archive), Oct 2025 · NATO / DVIDS'],ty3:['foot/v48/ty3.mp4','NATO jets on Black Sea air policing from Romania (archive), Oct 2025 · NATO / DVIDS'],rp1:['foot/v48/rp1.mp4','Ship at Sulina port (archive, illustrative), Jun 2022 · Corneliu Preda'],ro1:['foot/v48/ro1.mp4','Smoke from the Oris Sofi, 18 Dec 2026 · MaritimeBul via Türkiye Today'],ro3:['foot/v48/ro3.mp4','Smoke from the Oris Sofi, 18 Dec 2026 · MaritimeBul via Türkiye Today'],ro2:['foot/v48/ro2.mp4','Smoke from the Oris Sofi, 18 Dec 2026 · MaritimeBul via Türkiye Today'],sh2:['foot/v48/sh2.mp4','Tanker Oris Sofi after drone strike, off Sulina, 18 Dec 2026 · ARSVOM via Cuget Liber'],f36:['foot/v48/f36.mp4','Romanian F-16s on NATO air policing (archive), Aug 2023 · Romanian Army'],f17:['foot/v48/f17.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],rs1:['foot/v48/rs1.mp4','Danube near Sulina (archive, illustrative), Aug 2023'],rs7:['foot/v48/rs7.mp4','Danube near Sulina (archive, illustrative), Aug 2023'],rs3:['foot/v48/rs3.mp4','Danube near Sulina (archive, illustrative), Aug 2023'],rg1:['foot/v48/rg1.mp4','GMA Sultan smoking at night, 18 Dec 2026 · MaritimeBul via Türkiye Today'],rg2:['foot/v48/rg2.mp4','GMA Sultan smoking at night, 18 Dec 2026 · MaritimeBul via Türkiye Today'],f23:['foot/v48/f23.mp4','Romanian F-16s on NATO air policing (archive), Jun 2023 · NATO'],rn1:['foot/v48/rn1.mp4','Rescue at the GMA Sultan, off Sulina, 18 Dec 2026 · ARSVOM via TL News'],rn2:['foot/v48/rn2.mp4','Rescue at the GMA Sultan, off Sulina, 18 Dec 2026 · ARSVOM via TL News'],f27:['foot/v48/f27.mp4','Romanian F-16s on NATO air policing (archive), Jun 2023 · NATO'],f112:['foot/v48/f112.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],dm1:['foot/v48/dm1.mp4','Nicușor Dan arrives at the Interior Ministry, Bucharest, 19 Dec 2026 · Romanian Interior Ministry'],dm4:['foot/v48/dm4.mp4','Nicușor Dan arrives at the Interior Ministry, Bucharest, 19 Dec 2026 · Romanian Interior Ministry'],dm5:['foot/v48/dm5.mp4','Nicușor Dan arrives at the Interior Ministry, Bucharest, 19 Dec 2026 · Romanian Interior Ministry'],dn1:['foot/v48/dn1.mp4','Nicușor Dan, briefing at the Interior Ministry, Bucharest, 19 Dec 2026 · Romanian Presidency'],ca1:['foot/v48/ca1.mp4','Nicușor Dan, Romanian President, Bucharest, 19 Dec 2026 · Romanian Presidency'],f34:['foot/v48/f34.mp4','Romanian F-16s on NATO air policing (archive), Aug 2023 · Romanian Army'],rp5:['foot/v48/rp5.mp4','Ship at Sulina port (archive, illustrative), Jun 2022 · Corneliu Preda'],f18:['foot/v48/f18.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],ty4:['foot/v48/ty4.mp4','NATO jets on Black Sea air policing from Romania (archive), Oct 2025 · NATO / DVIDS'],ty8:['foot/v48/ty8.mp4','NATO jets on Black Sea air policing from Romania (archive), Oct 2025 · NATO / DVIDS'],f31:['foot/v48/f31.mp4','Romanian F-16s on NATO air policing (archive), Aug 2023 · Romanian Army'],f25:['foot/v48/f25.mp4','Romanian F-16s on NATO air policing (archive), Jun 2023 · NATO'],f14:['foot/v48/f14.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],rp6:['foot/v48/rp6.mp4','Ship at Sulina port (archive, illustrative), Jun 2022 · Corneliu Preda'],f19:['foot/v48/f19.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],f211:['foot/v48/f211.mp4','Romanian F-16s on NATO air policing (archive), Jun 2023 · NATO'],f110:['foot/v48/f110.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],f115:['foot/v48/f115.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],f38:['foot/v48/f38.mp4','Romanian F-16s on NATO air policing (archive), Aug 2023 · Romanian Army'],f22:['foot/v48/f22.mp4','Romanian F-16s on NATO air policing (archive), Jun 2023 · NATO'],f75:['foot/v48/f75.mp4','Romanian F-16 pilots, Borcea (archive), Jul 2024 · Romanian MoD / Observatorul Militar'],f72:['foot/v48/f72.mp4','Romanian F-16 pilots, Borcea (archive), Jul 2024 · Romanian MoD / Observatorul Militar'],rp9:['foot/v48/rp9.mp4','Ship at Sulina port (archive, illustrative), Jun 2022 · Corneliu Preda'],f12:['foot/v48/f12.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],f24:['foot/v48/f24.mp4','Romanian F-16s on NATO air policing (archive), Jun 2023 · NATO'],ty5:['foot/v48/ty5.mp4','NATO jets on Black Sea air policing from Romania (archive), Oct 2025 · NATO / DVIDS'],ty6:['foot/v48/ty6.mp4','NATO jets on Black Sea air policing from Romania (archive), Oct 2025 · NATO / DVIDS'],bs2:['foot/v48/bs2.mp4','Bastion coastal missile launcher (archive), Mar 2021 · Russian Ministry of Defence'],ib9:['foot/v48/ib9.mp4','Iskander-M launches (archive), Sep 2019 · Russian Ministry of Defence'],pf6:['foot/v48/pf6.mp4','Russian missile workshop (archive, illustrative), Jul 2018 · Russian Ministry of Defence'],pf4:['foot/v48/pf4.mp4','Russian missile workshop (archive, illustrative), Jul 2018 · Russian Ministry of Defence'],f32:['foot/v48/f32.mp4','Romanian F-16s on NATO air policing (archive), Aug 2023 · Romanian Army'],bs1:['foot/v48/bs1.mp4','Bastion coastal missile launcher (archive), Mar 2021 · Russian Ministry of Defence'],bm1:['foot/v48/bm1.mp4','Andrei Belousov, Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],bm2:['foot/v48/bm2.mp4','Andrei Belousov, Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],cb1:['foot/v48/cb1.mp4','Andrei Belousov, Defence Ministry board, Moscow, 17 Dec 2026 · Kremlin.ru'],bw2:['foot/v48/bw2.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bw7:['foot/v48/bw7.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],is3:['foot/v48/is3.mp4','Iskander-M launch (archive), Jun 2017 · Russian Ministry of Defence'],ib2:['foot/v48/ib2.mp4','Iskander-M launches (archive), Sep 2019 · Russian Ministry of Defence'],bw3:['foot/v48/bw3.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],bw5:['foot/v48/bw5.mp4','Defence Ministry board meeting, Moscow, 17 Dec 2026 · Kremlin.ru'],ia3:['foot/v48/ia3.mp4','Iskander-M launch (archive), Oct 2020 · Russian Ministry of Defence'],ia5:['foot/v48/ia5.mp4','Iskander-M launch (archive), Oct 2020 · Russian Ministry of Defence'],pf8:['foot/v48/pf8.mp4','Russian missile workshop (archive, illustrative), Jul 2018 · Russian Ministry of Defence'],ib8:['foot/v48/ib8.mp4','Iskander-M launches (archive), Sep 2019 · Russian Ministry of Defence'],bs8:['foot/v48/bs8.mp4','Bastion coastal missile launcher (archive), Mar 2021 · Russian Ministry of Defence'],bs9:['foot/v48/bs9.mp4','Bastion coastal missile launcher (archive), Mar 2021 · Russian Ministry of Defence'],bs3:['foot/v48/bs3.mp4','Bastion coastal missile launcher (archive), Mar 2021 · Russian Ministry of Defence'],bs5:['foot/v48/bs5.mp4','Bastion coastal missile launcher (archive), Mar 2021 · Russian Ministry of Defence'],is4:['foot/v48/is4.mp4','Iskander-M launch (archive), Jun 2017 · Russian Ministry of Defence'],bs7:['foot/v48/bs7.mp4','Bastion coastal missile launcher (archive), Mar 2021 · Russian Ministry of Defence'],bs6:['foot/v48/bs6.mp4','Bastion coastal missile launcher (archive), Mar 2021 · Russian Ministry of Defence'],bs4:['foot/v48/bs4.mp4','Bastion coastal missile launcher (archive), Mar 2021 · Russian Ministry of Defence'],is8:['foot/v48/is8.mp4','Iskander-M launch (archive), Jun 2017 · Russian Ministry of Defence'],is6:['foot/v48/is6.mp4','Iskander-M launch (archive), Jun 2017 · Russian Ministry of Defence'],is7:['foot/v48/is7.mp4','Iskander-M launch (archive), Jun 2017 · Russian Ministry of Defence'],na4:['foot/v48/na4.mp4','NASAMS with AN/MPQ-64 radar (archive), Norway 2018 · NATO / DVIDS'],na8:['foot/v48/na8.mp4','NASAMS with AN/MPQ-64 radar (archive), Norway 2018 · NATO / DVIDS'],na9:['foot/v48/na9.mp4','NASAMS with AN/MPQ-64 radar (archive), Norway 2018 · NATO / DVIDS'],dz1:['foot/v48/dz1.mp4','Aftermath of Russian strike, Zaporizhzhia, 19 Dec 2026 · DSNS Ukraine'],dz3:['foot/v48/dz3.mp4','Aftermath of Russian strike, Zaporizhzhia, 19 Dec 2026 · DSNS Ukraine'],dz10:['foot/v48/dz10.mp4','Aftermath of Russian strike, Zaporizhzhia, 19 Dec 2026 · DSNS Ukraine'],dc2:['foot/v48/dc2.mp4','Aftermath of Russian strike, Cherkasy, 19 Dec 2026 · DSNS Ukraine'],na1:['foot/v48/na1.mp4','NASAMS with AN/MPQ-64 radar (archive), Norway 2018 · NATO / DVIDS'],na7:['foot/v48/na7.mp4','NASAMS with AN/MPQ-64 radar (archive), Norway 2018 · NATO / DVIDS'],dc4:['foot/v48/dc4.mp4','Aftermath of Russian strike, Cherkasy, 19 Dec 2026 · DSNS Ukraine'],dz5:['foot/v48/dz5.mp4','Aftermath of Russian strike, Zaporizhzhia, 19 Dec 2026 · DSNS Ukraine'],na5:['foot/v48/na5.mp4','NASAMS with AN/MPQ-64 radar (archive), Norway 2018 · NATO / DVIDS'],na2:['foot/v48/na2.mp4','NASAMS with AN/MPQ-64 radar (archive), Norway 2018 · NATO / DVIDS'],ly1:['foot/v48/ly1.mp4','63rd Brigade strikes, Lyman direction, Dec 2026 · 63rd Brigade, 3rd Corps'],ly2:['foot/v48/ly2.mp4','63rd Brigade strikes, Lyman direction, Dec 2026 · 63rd Brigade, 3rd Corps'],ly8:['foot/v48/ly8.mp4','63rd Brigade strikes, Lyman direction, Dec 2026 · 63rd Brigade, 3rd Corps'],ly5:['foot/v48/ly5.mp4','63rd Brigade strikes, Lyman direction, Dec 2026 · 63rd Brigade, 3rd Corps'],ly9:['foot/v48/ly9.mp4','63rd Brigade strikes, Lyman direction, Dec 2026 · 63rd Brigade, 3rd Corps'],ly6:['foot/v48/ly6.mp4','63rd Brigade strikes, Lyman direction, Dec 2026 · 63rd Brigade, 3rd Corps'],ib6:['foot/v48/ib6.mp4','Iskander-M launches (archive), Sep 2019 · Russian Ministry of Defence'],f310:['foot/v48/f310.mp4','Romanian F-16s on NATO air policing (archive), Aug 2023 · Romanian Army'],f16:['foot/v48/f16.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],f26:['foot/v48/f26.mp4','Romanian F-16s on NATO air policing (archive), Jun 2023 · NATO'],f35:['foot/v48/f35.mp4','Romanian F-16s on NATO air policing (archive), Aug 2023 · Romanian Army'],f13:['foot/v48/f13.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],f15:['foot/v48/f15.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],ib3:['foot/v48/ib3.mp4','Iskander-M launches (archive), Sep 2019 · Russian Ministry of Defence'],ib4:['foot/v48/ib4.mp4','Iskander-M launches (archive), Sep 2019 · Russian Ministry of Defence'],na12:['foot/v48/na12.mp4','NASAMS with AN/MPQ-64 radar (archive), Norway 2018 · NATO / DVIDS'],na3:['foot/v48/na3.mp4','NASAMS with AN/MPQ-64 radar (archive), Norway 2018 · NATO / DVIDS'],kt3:['foot/v48/kt3.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Ukrainian official video'],kt4:['foot/v48/kt4.mp4','Strike on the Crimean Bridge, 17 Nov 2026 · Ukrainian official video'],f69:['foot/v48/f69.mp4','Romanian F-16s, Borcea air base (archive), Mar 2026 · Romanian MoD / Observatorul Militar'],f210:['foot/v48/f210.mp4','Romanian F-16s on NATO air policing (archive), Jun 2023 · NATO'],f28:['foot/v48/f28.mp4','Romanian F-16s on NATO air policing (archive), Jun 2023 · NATO'],f39:['foot/v48/f39.mp4','Romanian F-16s on NATO air policing (archive), Aug 2023 · Romanian Army'],f311:['foot/v48/f311.mp4','Romanian F-16s on NATO air policing (archive), Aug 2023 · Romanian Army'],ia4:['foot/v48/ia4.mp4','Iskander-M launch (archive), Oct 2020 · Russian Ministry of Defence'],f113:['foot/v48/f113.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],f610:['foot/v48/f610.mp4','Romanian F-16s, Borcea air base (archive), Mar 2026 · Romanian MoD / Observatorul Militar'],f33:['foot/v48/f33.mp4','Romanian F-16s on NATO air policing (archive), Aug 2023 · Romanian Army'],f111:['foot/v48/f111.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],f212:['foot/v48/f212.mp4','Romanian F-16s on NATO air policing (archive), Jun 2023 · NATO'],f114:['foot/v48/f114.mp4','Romanian F-16 air policing (archive), Dec 2021 · Romanian MoD / Observatorul Militar'],f29:['foot/v48/f29.mp4','Romanian F-16s on NATO air policing (archive), Jun 2023 · NATO'],f76:['foot/v48/f76.mp4','Romanian F-16 pilots, Borcea (archive), Jul 2024 · Romanian MoD / Observatorul Militar'],ly4:['foot/v48/ly4.mp4','63rd Brigade strikes, Lyman direction, Dec 2026 · 63rd Brigade, 3rd Corps'],ib7:['foot/v48/ib7.mp4','Iskander-M launches (archive), Sep 2019 · Russian Ministry of Defence']});
B('Crimean Bridge Hit Twice in 48 Hours','ks1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('48 hours nato','ks6',0.1,(t,l,s)=>{dim(.08);});
B('NATO F-16 Shoots Down Drone','f61',0.1,(t,l,s)=>{dim(.08);});
B('Russia Unveils 1,000km Missile.','is1',0.1,(t,l,s)=>{dim(.08);});
S('All three of those shocks hit inside a single forty-eight-hour window',[33,46,5.0,5.3],(t,l,s)=>{ua(t,s.t0,{fa:.3});ru(t,s.t0,{fa:.3});ro(t,s.t0+.2,{flag:'flag_ro'});ping(P9.krb,t,s.t0+.6,RUC,60);pin9(P9.krb,'CRIMEAN BRIDGE',t,s.t0+.7,RUC,{dy:-56});ping(P9.sul,t,s.t0+1.2,YL,60);pin9(P9.sul,'SULINA · F-16',t,s.t0+1.3,YL,{dy:-56});pin9(P9.mos,'MOSCOW · NEW MISSILE',t,s.t0+1.8,'#ffffff',{dy:-50});bottomTag('18–20 DEC 2026 · 48 HOURS',t,s.t0+1.4);},{sx:[[0,'whoosh_long',-20]]});
B('they prove this war is entering a faster, far more volatile phase.','ks2',0.1,(t,l,s)=>{dim(.08);});
B('far more volatile','ks3',0.1,(t,l,s)=>{dim(.08);});
B('Over the Black Sea, Romanian Air Force F-16 fighter jets','f11',0.1,(t,l,s)=>{dim(.08);});
B('f-16 fighter jets','f37',0.1,(t,l,s)=>{dim(.08);});
B('shot down a drone violating NATO airspace,','f21',0.1,(t,l,s)=>{dim(.08);});
B('less than twenty-four hours after three commercial ships caught fire','sh1',0.1,(t,l,s)=>{dim(.08);});
B('three commercial ships','sh4',0.1,(t,l,s)=>{dim(.08);});
B('strikes off romania\'s','sh3',0.1,(t,l,s)=>{dim(.08);});
S('Across the water in the Kerch Strait, explosions rocked the Crimean Bridge twice in two days,',[36.55,45.28,9.4,9.8],(t,l,s)=>{neon(BRIDGE,t,s.t0+.3,1.0,YL,{w:7});pin9(P9.ker,'KERCH',t,s.t0+.4,'#ffffff',{dy:-56});pin9(P9.tam,'TAMAN',t,s.t0+.6,'#ffffff',{dy:56});bm([36.63,45.27],t,s.t0+1.2);if(t>s.t0+2.4)bm([36.58,45.29],t,s.t0+2.4);bottomTag('18 DEC + 20 DEC · RAIL LINK HIT',t,s.t0+1.4);});
B('last working link and right','ty2',0.1,(t,l,s)=>{dim(.08);});
S('And right in the middle of that firestorm, Moscow announced serial production',[33,50,4.2,4.5],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0+.2,{flag:'flag_ua'});ringKm(P9.bry,1000,t,s.t0+.6,RUC,{dash:[14,10]});pin9(P9.bry,'BRYANSK',t,s.t0+.6,RUC,{dy:-50});bigLbl('1,000 KM?',[30,55.5],t,s.t0+1.2,{size:100});bottomTag('KAMERTON · RANGE = MEDIA SPECULATION',t,s.t0+1.6);});
B('one Russian industry sources speculate could reach one thousand kilometers,','ia1',0.1,(t,l,s)=>{dim(.08);});
B('reach one thousand','ia7',0.1,(t,l,s)=>{dim(.08);});
B('every major city','ia8',0.1,(t,l,s)=>{dim(.08);});
B('its strike envelope','ia2',0.1,(t,l,s)=>{dim(.08);});
B('Politicians may still be talking about temporary holiday truces.','dc1',0.1,(t,l,s)=>{dim(.08);});
B('temporary holiday truces','dc6',0.1,(t,l,s)=>{dim(.08);});
B('On the water, in the air, and inside Russia\'s missile factories,','pf1',0.1,(t,l,s)=>{dim(.08);});
B('inside russia\'s missile','pf3',0.1,(t,l,s)=>{dim(.08);});
B('the real fight is accelerating at breakneck speed.','ib1',0.1,(t,l,s)=>{dim(.08);});
B('breakneck speed start','ib5',0.1,(t,l,s)=>{dim(.08);});
S('Start in the Kerch Strait, because Moscow\'s prized nineteen-kilometer lifeline',[35.5,45.3,7.0,7.3],(t,l,s)=>{ua(t,s.t0,{fa:.35});ru(t,s.t0+.1,{fa:.3});neon(BRIDGE,t,s.t0+.5,1.0,YL,{w:8});ruler([36.47,45.30],[36.72,45.21],'19 KM',t,s.t0+1.2,YL);pin9(P9.sev,'CRIMEA',t,s.t0+.8,'#ffffff',{dy:-50});bottomTag('THE ONLY FIXED LINK FROM RUSSIA TO CRIMEA',t,s.t0+1.6);});
B('Just last month, on November seventeenth,','ks4',0.1,(t,l,s)=>{dim(.08);tag('1 · KERCH UNDER FIRE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('seventeenth ukrainian strikes','ks5',0.1,(t,l,s)=>{dim(.08);});
B('collapsed a major roadway arch and span of the Crimean Bridge','kt1',0.1,(t,l,s)=>{dim(.08);});
B('the crimean bridge','kt2',0.1,(t,l,s)=>{dim(.08);});
S('cutting off vehicle traffic altogether.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_arch',t,s,'Damaged road span of the Crimean Bridge, 19 Nov 2026 · satellite image: Vantor via The War Zone');});
B('Since then, only the parallel railway deck remained usable.','kq1',0.1,(t,l,s)=>{dim(.08);});
B('railway deck remained','kq3',0.1,(t,l,s)=>{dim(.08);});
B('In fact, open-source intelligence reported by Russian outlet ASTRA','xc1',0.1,(t,l,s)=>{dim(.08);});
B('outlet astra suggested','xc4',0.1,(t,l,s)=>{dim(.08);});
B('to repurpose part','xc6',0.1,(t,l,s)=>{dim(.08);});
B('a makeshift bypass for automobile traffic','xc2',0.1,(t,l,s)=>{dim(.08);});
B('a move analysts say showed how badly previous strikes','xb1',0.1,(t,l,s)=>{dim(.08);});
B('strikes had compromised','xb8',0.1,(t,l,s)=>{dim(.08);});
S('Then came Friday, December eighteenth.',[36.6,45.27,9.6,10.0],(t,l,s)=>{neon(BRIDGE,t,s.t0+.2,.8,YL,{w:7});pin9(P9.tam,'TAMAN SIDE',t,s.t0+.5,'#ffffff',{dy:56});bm([36.63,45.27],t,s.t0+.9);ping([36.63,45.27],t,s.t0+1.0,RUC,60);bigLbl('100+ M OF TRACK',[36.6,45.40],t,s.t0+1.6,{size:84});bottomTag('18 DEC 2026 · KERCH–TAMAN TRAINS HALTED',t,s.t0+1.3);});
B('Ukrainian forces struck the railway crossing from the Taman side','kc1',0.1,(t,l,s)=>{dim(.08);});
B('crossing from the','kc3',0.1,(t,l,s)=>{dim(.08);});
B('alongside a suspected follow-up hit from occupied Crimea','kc2',0.1,(t,l,s)=>{dim(.08);});
B('from occupied crimea','kc4',0.1,(t,l,s)=>{dim(.08);});
B('Satellite imagery and assessments pointed to damage','xb2',0.1,(t,l,s)=>{dim(.08);});
B('across more than','xb7',0.1,(t,l,s)=>{dim(.08);});
B('track and the','xb6',0.1,(t,l,s)=>{dim(.08);});
B('forcing Russia\'s Southern Suburban Passenger Company to halt trains','kr1',0.1,(t,l,s)=>{dim(.08);});
B('to halt trains','kr7',0.1,(t,l,s)=>{dim(.08);});
B('in both directions','kr9',0.1,(t,l,s)=>{dim(.08);});
B('Russian Deputy Prime Minister Marat Khusnullin insisted','kq2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('KHUSNULLIN: "NO CRITICAL DAMAGE"',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('the bridge had','kq4',0.1,(t,l,s)=>{dim(.08);});
B('and Russia\'s Transport Ministry soon announced that rail services had resumed.','kr2',0.1,(t,l,s)=>{dim(.08);});
B('that rail services','kr8',0.1,(t,l,s)=>{dim(.08);});
B('That pause didn\'t even survive the weekend.','xc3',0.1,(t,l,s)=>{dim(.08);});
B('survive the weekend','xc9',0.1,(t,l,s)=>{dim(.08);});
S('Early Sunday morning, December twentieth',[36.4,45.3,8.6,9.0],(t,l,s)=>{neon(BRIDGE,t,s.t0+.2,.8,YL,{w:7});pin9(P9.ker,'KERCH',t,s.t0+.4,'#ffffff',{dy:-56});pin9(P9.pry,'S-300 / S-400 SITE (REPORTED)',t,s.t0+1.2,RUC,{dy:56});pingsIn([36.3,45.22,36.65,45.42],6,t,s.t0+.8,RUC,22,.2);bigLbl('200+ DRONES & MISSILES?',[36.45,45.48],t,s.t0+1.8,{size:76});bottomTag('20 DEC 2026 · CLAIMED BY OCCUPATION AUTHORITIES',t,s.t0+1.4);});
B('explosions and gunfire erupted across Kerch once again','ke1',0.1,(t,l,s)=>{dim(.08);});
B('across kerch once','ke2',0.1,(t,l,s)=>{dim(.08);});
B('Sergey Aksyonov, the Russian-installed head of occupied Crimea,','kd2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('AKSYONOV: TRAFFIC HALTED · 4 TRAINS DELAYED',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('of occupied crimea','kd1',0.1,(t,l,s)=>{dim(.08);});
B('and halted traffic','kd3',0.1,(t,l,s)=>{dim(.08);});
B('delaying four passenger trains','xc5',0.1,(t,l,s)=>{dim(.08);});
B('Occupation authorities claimed more than two hundred drones','kd4',0.1,(t,l,s)=>{dim(.08);});
B('drones and missiles','kr4',0.1,(t,l,s)=>{dim(.08);});
B('crimean bridge overnight','xc12',0.1,(t,l,s)=>{dim(.08);});
B('Local channels also reported explosions','kr6',0.1,(t,l,s)=>{dim(.08);});
B('tes terminal 1','xc10',0.1,(t,l,s)=>{dim(.08);});
B('complex an s-300','xc8',0.1,(t,l,s)=>{dim(.08);});
B('air defense site','kr5',0.1,(t,l,s)=>{dim(.08);});
B('an unfinished cement plant in Kerch','xc11',0.1,(t,l,s)=>{dim(.08);});
B('kerch suspected of','xc7',0.1,(t,l,s)=>{dim(.08);});
B('attack drones and','xb5',0.1,(t,l,s)=>{dim(.08);});
S('To keep the record straight, morning photos shared by Crimean Wind',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_stand',t,s,'Main rail arch still standing, morning of 20 Dec 2026 · photo: Crimean Wind');});
B('and Ukraine\'s Defense Forces have not officially detailed the latest operation.','xb4',0.1,(t,l,s)=>{dim(.08);});
B('detailed the latest','xb3',0.1,(t,l,s)=>{dim(.08);});
S('Yet the strategic message is unmistakable.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_west',t,s,'Crimean Bridge, western end, 19 Nov 2026 · satellite image: Vantor via The War Zone');});
B('With repair crews exposed to repeated strikes,','kr4',0.1,(t,l,s)=>{dim(.08);});
B('Moscow cannot guarantee safe transit','xc4',0.1,(t,l,s)=>{dim(.08);});
B('most important southern','xc6',0.1,(t,l,s)=>{dim(.08);});
S('And the Kerch Strait is only one target on Kyiv\'s list.',[37.5,45.3,7.0,7.3],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.3});pin9(P9.ilsk,'ILSKY REFINERY',t,s.t0+7.6,RUC,{dy:-56});icon3('flagw_refinery',P9.ilsk,80,t,s.t0+7.8,{});pin9(P9.pak,'PRIMORSKO-AKHTARSK',t,s.t0+9.5,RUC,{dy:-56});bottomTag('19 DEC 2026 · UKRAINIAN GENERAL STAFF',t,s.t0+1.4);});
S('sparking explosions and fires',[38.57,44.84,10.0,10.4],(t,l,s)=>{icon3('flagw_refinery',P9.ilsk,110,t,s.t0+.1,{});pin9(P9.ilsk,'ILSKY OIL REFINERY · KRASNODAR KRAI',t,s.t0+.2,RUC,{dy:-70});bm(P9.ilsk,t,s.t0+.4);bm([38.59,44.85],t,s.t0+1.0);});
S('alongside a direct hit on a Russian Shahed drone launch base',[38.17,46.05,9.6,10.0],(t,l,s)=>{icon3('flagw_drone',P9.pak,100,t,s.t0+.2,{});pin9(P9.pak,'PRIMORSKO-AKHTARSK · SHAHED LAUNCH BASE',t,s.t0+.3,RUC,{dy:-70});bm(P9.pak,t,s.t0+1.2);bottomTag('HIT CONFIRMED BY UKRAINIAN GENERAL STAFF',t,s.t0+.8);});
S('Even more alarming for the Kremlin is the fallout just revealed',[33,58,4.4,4.7],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{flag:'flag_ua'});pin9(P9.kir,'MOROZOV PLANT · LENINGRAD REGION',t,s.t0+.5,RUC,{dy:-56});icon3('flagw_factory',P9.kir,90,t,s.t0+.8,{});neon([[33,51],[32,55],P9.kir],t,s.t0+.6,1.4,YL,{w:5,dash:[14,9]});bigLbl('OFFLINE ~4 MONTHS?',[33,61.5],t,s.t0+1.8,{size:84});bottomTag('1 DEC 2026 STRIKE · UKRAINIAN GENERAL STAFF CLAIM',t,s.t0+1.4);});
B('according to ukraine\'s general staff','pf5',0.1,(t,l,s)=>{dim(.08);});
B('the blast shut the facility down for an estimated four months,','pf2',0.1,(t,l,s)=>{dim(.08);});
B('estimated four months','pf9',0.1,(t,l,s)=>{dim(.08);});
B('moscow to begin','pf7',0.1,(t,l,s)=>{dim(.08);});
B('disrupting state defense orders for two hundred fifty Iskander-M ballistic missiles','is2',0.1,(t,l,s)=>{dim(.08);});
B('fifty iskander m','is9',0.1,(t,l,s)=>{dim(.08);});
B('as well as orders tied to Russia\'s nuclear-capable RS-24 Yars','ya1',0.1,(t,l,s)=>{dim(.08);});
B('capable rs-24 yars','ya3',0.1,(t,l,s)=>{dim(.08);});
B('intercontinental ballistic missiles','ya5',0.1,(t,l,s)=>{dim(.08);});
B('While Kyiv hammers Russia\'s bridges, refineries, and missile supply lines,','is10',0.1,(t,l,s)=>{dim(.08);});
B('refineries and missile','is5',0.1,(t,l,s)=>{dim(.08);});
B('the war is simultaneously spilling straight into NATO\'s backyard.','ty1',0.1,(t,l,s)=>{dim(.08);});
B('into nato\'s backyard','ty3',0.1,(t,l,s)=>{dim(.08);});
S('Shift west across the Black Sea to the mouth of the Danube.',[31,44.5,5.6,5.9],(t,l,s)=>{ro(t,s.t0,{flag:'flag_ro'});ua(t,s.t0+.1,{fa:.3});ru(t,s.t0+.1,{fa:.25});pin9(P9.sul,'SULINA',t,s.t0+.5,YL,{dy:-56});neon([P9.sev,[32,44.9],P9.sul],t,s.t0+.8,1.6,RUC,{w:5,dash:[14,9]});bottomTag('DANUBE MOUTH · NATO COASTLINE',t,s.t0+1.4);});
B('On Friday evening, December eighteenth,','rp1',0.1,(t,l,s)=>{dim(.08);tag('2 · NATO\'S BACKYARD',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('three separate commercial ships were struck by drones','ro1',0.1,(t,l,s)=>{dim(.08);});
B('drones inside and','ro3',0.1,(t,l,s)=>{dim(.08);});
B('romanian territorial waters','ro2',0.1,(t,l,s)=>{dim(.08);});
S('First, fire broke out aboard the Panama-flagged oil and chemical tanker Oris Sofi',[29.75,45.1,9.0,9.4],(t,l,s)=>{ro(t,s.t0,{fa:.4});pin9(P9.sul,'SULINA',t,s.t0+.3,'#ffffff',{dy:-56});icon3('flagw_tanker',[29.67,45.0],70,t,s.t0+.6,{});pin9([29.67,45.0],'ORIS SOFI',t,s.t0+.8,RUC,{dy:56});icon3('flagw_cargo_ship',[29.8,45.13],70,t,s.t0+2.0,{});pin9([29.8,45.13],'GMA SULTAN',t,s.t0+2.2,RUC,{dy:-56});icon3('flagw_cargo_ship',[29.55,45.02],60,t,s.t0+3.2,{});pin9([29.55,45.02],'QUEEN B II',t,s.t0+3.4,RUC,{dy:56});bottomTag('18 DEC 2026 · 3 SHIPS HIT OFF SULINA',t,s.t0+1.2);});
B('prompting the Romanian Naval Authority to launch an urgent search for its captain','sh2',0.1,(t,l,s)=>{dim(.08);});
B('urgent search for','f36',0.1,(t,l,s)=>{dim(.08);});
B('crew members were','f17',0.1,(t,l,s)=>{dim(.08);});
B('A second vessel, the Cyprus-flagged Queen B II,','rs1',0.1,(t,l,s)=>{dim(.08);});
B('b ii was','rs7',0.1,(t,l,s)=>{dim(.08);});
B('with its crew','rs3',0.1,(t,l,s)=>{dim(.08);});
B('Then a drone slammed into the Togo-flagged cargo ship GMA Sultan','rg1',0.1,(t,l,s)=>{dim(.08);});
B('cargo ship gma','rg2',0.1,(t,l,s)=>{dim(.08);});
B('three point four','f23',0.1,(t,l,s)=>{dim(.08);});
B('igniting another fire and forcing a rescue vessel','rn1',0.1,(t,l,s)=>{dim(.08);});
B('forcing a rescue','rn2',0.1,(t,l,s)=>{dim(.08);});
B('to establish contact with its sixteen crew members.','f27',0.1,(t,l,s)=>{dim(.08);});
B('sixteen crew members','f112',0.1,(t,l,s)=>{dim(.08);});
B('On Saturday, Romanian President Nicușor Dan dropped every trace of diplomatic hesitation.','dm1',0.1,(t,l,s)=>{dim(.08);});
B('dan dropped every','dm4',0.1,(t,l,s)=>{dim(.08);});
B('diplomatic hesitation speaking','dm5',0.1,(t,l,s)=>{dim(.08);});
B('Speaking at a security briefing,','dn1',0.1,(t,l,s)=>{dim(.08);});
B('Without doubt, the drones that hit the commercial ships yesterday','ca1',0.1,(t,l,s)=>{dim(.08);sub2('"Without doubt, the drones that hit the commercial ships yesterday','are Russian drones, sent from the Crimean peninsula to these commercial ships."',t,s.t0+0.3);});
S('Pointing directly to flight trajectories and debris examined from previous Black Sea attacks.',[31.5,45.2,5.4,5.7],(t,l,s)=>{ro(t,s.t0,{flag:'flag_ro'});ru(t,s.t0+.2,{fa:.3});ua(t,s.t0+.2,{fa:.3});pin9(P9.sev,'CRIMEA',t,s.t0+.5,RUC,{dy:-50});neon([P9.sev,[31.5,44.8],[29.75,45.08]],t,s.t0+.8,1.6,RUC,{w:6});pin9(P9.sul,'SULINA',t,s.t0+2.4,YL,{dy:-56});bottomTag('DAN: DRONES LAUNCHED FROM CRIMEA',t,s.t0+1.6);});
B('involvement as commercial shipping lanes','f34',0.1,(t,l,s)=>{dim(.08);});
B('As commercial shipping lanes along NATO\'s Black Sea coast come under fire','rp5',0.1,(t,l,s)=>{dim(.08);});
B('black sea coast','f18',0.1,(t,l,s)=>{dim(.08);});
B('and alliance fighter jets shift from patrolling to shooting','ty4',0.1,(t,l,s)=>{dim(.08);});
B('from patrolling to','ty8',0.1,(t,l,s)=>{dim(.08);});
B('hit subscribe right now','f31',0.1,(t,l,s)=>{dim(.08);});
B('clear verified breakdown','f25',0.1,(t,l,s)=>{dim(.08);});
B('the next escalation','f14',0.1,(t,l,s)=>{dim(.08);});
B('Because Romania didn\'t stop at a press conference.','rp6',0.1,(t,l,s)=>{dim(.08);});
B('at a press','f19',0.1,(t,l,s)=>{dim(.08);});
S('At around four o\'clock Saturday afternoon, December nineteenth,',[28.8,44.8,6.6,6.9],(t,l,s)=>{ro(t,s.t0,{flag:'flag_ro'});pin9(P9.fet,'FETEȘTI AIR BASE',t,s.t0+.4,NB,{dy:-56});mover('flagw_fighter_jet',[P9.fet,[29.0,44.6],[30.0,44.85]],t,s.t0+.8,2.2,NB,{L:70});icon3('flagw_drone',[30.2,44.9],70,t,s.t0+1.8,{});bm([30.15,44.88],t,s.t0+3.0);bottomTag('19 DEC 2026 · ~16:00 · DRONE SHOT DOWN (ROMANIAN MoD)',t,s.t0+1.4);});
B('and shot down a drone that crossed','f211',0.1,(t,l,s)=>{dim(.08);});
B('into romanian airspace','f110',0.1,(t,l,s)=>{dim(.08);});
B('Romania\'s Defense Ministry announced the shootdown immediately,','f115',0.1,(t,l,s)=>{dim(.08);});
B('announced the shootdown','f38',0.1,(t,l,s)=>{dim(.08);});
B('without publicly identifying the drone\'s origin','f22',0.1,(t,l,s)=>{dim(.08);});
B('origin in its','f75',0.1,(t,l,s)=>{dim(.08);});
B('Still, coming less than twenty-four hours after three merchant vessels burned off Sulina,','f72',0.1,(t,l,s)=>{dim(.08);});
B('three merchant vessels','rp9',0.1,(t,l,s)=>{dim(.08);});
B('a NATO F-16 pulling the trigger over alliance waters','f12',0.1,(t,l,s)=>{dim(.08);});
B('the trigger over','f24',0.1,(t,l,s)=>{dim(.08);});
B('marks a sharp tightening of Europe\'s defensive posture.','ty5',0.1,(t,l,s)=>{dim(.08);});
B('europe\'s defensive posture','ty6',0.1,(t,l,s)=>{dim(.08);});
B('Now ask the obvious question:','bs2',0.1,(t,l,s)=>{dim(.08);tag('3 · MOSCOW HITS BACK',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('its crimean rail','ib9',0.1,(t,l,s)=>{dim(.08);});
B('a major missile factory sidelined for months,','pf6',0.1,(t,l,s)=>{dim(.08);});
B('sidelined for months','pf4',0.1,(t,l,s)=>{dim(.08);});
B('and NATO jets firing over the Black Sea,','f32',0.1,(t,l,s)=>{dim(.08);});
B('how is Moscow pushing back?','bs1',0.1,(t,l,s)=>{dim(.08);});
B('Look at Russian Defense Minister Andrei Belousov\'s latest announcement.','bm1',0.1,(t,l,s)=>{dim(.08);});
B('belousov\'s latest announcement','bm2',0.1,(t,l,s)=>{dim(.08);});
B('Serial production is being launched','cb1',0.1,(t,l,s)=>{dim(.08);sub2('"Serial production is being launched of a missile system','with the Kamerton hypersonic missile."',t,s.t0+0.3);});
B('Russian industry sources and defense outlets immediately framed the weapon','bw2',0.1,(t,l,s)=>{dim(.08);});
B('framed the weapon','bw7',0.1,(t,l,s)=>{dim(.08);});
B('between the tactical Iskander ballistic missile','is3',0.1,(t,l,s)=>{dim(.08);});
B('and the longer-range Oreshnik.','ib2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.7)tagLbl('ORESHNIK · INTERMEDIATE-RANGE',W/2,H-150,YL,A(t,s.t0+.7,.3));});
B('According to Russian media speculation following Belousov\'s remarks,','bw3',0.1,(t,l,s)=>{dim(.08);});
B('following belousov\'s remarks','bw5',0.1,(t,l,s)=>{dim(.08);});
B('Kamerton\'s range could reach approximately one thousand kilometers.','ia3',0.1,(t,l,s)=>{dim(.08);chip('1,000 KM = SPECULATION',0,330,t,s.t0+0.4,C.amber);});
B('one thousand kilometers','ia5',0.1,(t,l,s)=>{dim(.08);});
S('Pull up a map, and you immediately see why Moscow wants that number dominating headlines.',[31,51,4.4,4.7],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0+.1,{flag:'flag_ua'});pin9(P9.bry,'BRYANSK',t,s.t0+7.6,RUC,{dy:-50});ringKm(P9.bry,1000,t,s.t0+8.2,RUC,{dash:[14,10]});bigLbl('1,000 KM?',[31,55.8],t,s.t0+9,{size:90});pin9(P9.lvi,'LVIV',t,s.t0+16.5,'#ffffff',{dy:-46});pin9(P9.lut,'LUTSK',t,s.t0+17.5,'#ffffff',{dy:-46});pin9(P9.uzh,'UZHHOROD',t,s.t0+18.2,'#ffffff',{dy:46});bottomTag('IF THE 1,000 KM CLAIM IS TRUE · ILLUSTRATIVE',t,s.t0+2);});
B('Yet military analysts are urging a hard dose of skepticism.','pf8',0.1,(t,l,s)=>{dim(.08);});
B('hard dose of','ib8',0.1,(t,l,s)=>{dim(.08);});
B('Moscow court filings show a state development contract with the Novator Design Bureau','bs8',0.1,(t,l,s)=>{dim(.08);});
B('with the novator','bs9',0.1,(t,l,s)=>{dim(.08);});
B('dates all the','bs3',0.1,(t,l,s)=>{dim(.08);});
B('and suffered years of delays.','bs5',0.1,(t,l,s)=>{dim(.08);});
B('of delays conflicting','is4',0.1,(t,l,s)=>{dim(.08);});
B('Conflicting patent links and technical designations','bs7',0.1,(t,l,s)=>{dim(.08);});
B('leave the missile\'s','bs6',0.1,(t,l,s)=>{dim(.08);});
B('and combat readiness','bs4',0.1,(t,l,s)=>{dim(.08);});
B('In wartime, announcing mass production can be just as much about psychological pressure','is8',0.1,(t,l,s)=>{dim(.08);});
B('can be just','is6',0.1,(t,l,s)=>{dim(.08);});
B('as battlefield reality','is7',0.1,(t,l,s)=>{dim(.08);});
S('What is undeniably real, however, is the tempo of Russia\'s current air campaign.',[32,49,5.0,5.3],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua'});ru(t,s.t0+.1,{fa:.3});pingsIn([24,46.5,38,51.5],14,t,s.t0+.4,RUC,22,.12);bigLbl('3 MISSILES + 155 DRONES',[31,52.6],t,s.t0+1.2,{size:90});bottomTag('NIGHT OF 18–19 DEC 2026 · UKRAINIAN AIR FORCE',t,s.t0+1.6);});
B('russian forces fired three ballistic','na4',0.1,(t,l,s)=>{dim(.08);});
B('missiles and one','na8',0.1,(t,l,s)=>{dim(.08);});
B('drones at ukraine','na9',0.1,(t,l,s)=>{dim(.08);});
B('And the hardware inside those waves is evolving fast.','dz1',0.1,(t,l,s)=>{dim(.08);});
B('is evolving fast','dz3',0.1,(t,l,s)=>{dim(.08);});
S('Open-source reports out of Dnipropetrovsk Oblast',[35.4,48.4,7.6,8.0],(t,l,s)=>{ua(t,s.t0,{fa:.35});pin9(P9.syn,'SYNELNYKOVE AREA',t,s.t0+.4,YL,{dy:-56});icon3('flagw_geran3',[36.4,48.0],80,t,s.t0+.8,{});mover('flagw_drone',[[37.6,47.6],[36.4,48.1],P9.syn],t,s.t0+.9,1.8,RUC,{L:60});icon3('flagw_radar_dish',P9.syn,70,t,s.t0+2.0,{});bm(P9.syn,t,s.t0+2.6);bottomTag('CLAIMED: GERAN-4 HITS NASAMS + RADAR (MONITORING)',t,s.t0+1.4);});
B('struck a Ukrainian AN/MPQ-64 radar','dz10',0.1,(t,l,s)=>{dim(.08);});
B('anmpq-64 radar and','dc2',0.1,(t,l,s)=>{dim(.08);});
B('and a Western-supplied NASAMS surface-to-air missile launcher.','na1',0.1,(t,l,s)=>{dim(.08);});
B('surface to air','na7',0.1,(t,l,s)=>{dim(.08);});
B('Rather than merely saturating city skies,','dc4',0.1,(t,l,s)=>{dim(.08);});
B('Moscow is using faster turbojet drones to hunt down Ukraine\'s air-defense umbrella itself.','dz5',0.1,(t,l,s)=>{dim(.08);});
B('to hunt down','na5',0.1,(t,l,s)=>{dim(.08);});
B('umbrella itself meanwhile','na2',0.1,(t,l,s)=>{dim(.08);});
S('Meanwhile, on the ground, the fighting hasn\'t frozen for a second.',[37.8,49.0,7.0,7.3],(t,l,s)=>{ua(t,s.t0,{fa:.35});ru(t,s.t0,{fa:.25});pin9(P9.lym,'LYMAN',t,s.t0+.4,YL,{dy:-56});neon([[37.55,49.08],[37.7,49.04],[37.86,48.98]],t,s.t0+.8,1.2,NB,{w:7});bottomTag('ISW: UKRAINIAN TACTICAL ADVANCES',t,s.t0+1.2);});
B('the Institute for the Study of War reported Ukrainian tactical advances','ly1',0.1,(t,l,s)=>{dim(.08);});
B('ukrainian tactical advances','ly2',0.1,(t,l,s)=>{dim(.08);});
B('and east of Oleksandrivka','ly8',0.1,(t,l,s)=>{dim(.08);});
B('while Kyiv\'s intermediate-range strikes continue chewing through the supply corridors','ly5',0.1,(t,l,s)=>{dim(.08);});
B('chewing through the','ly9',0.1,(t,l,s)=>{dim(.08);});
B('supporting occupied crimea','ly6',0.1,(t,l,s)=>{dim(.08);});
S('Step back and look at the entire map over the last forty-eight hours.',[33,50,3.6,3.9],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.35});ro(t,s.t0,{fa:.45});ping(P9.krb,t,s.t0+.4,RUC,60);ping(P9.ilsk,t,s.t0+.7,RUC,50);ping(P9.kir,t,s.t0+1.0,RUC,50);ping(P9.sul,t,s.t0+1.3,YL,60);ping(P9.syn,t,s.t0+1.6,RUC,50);bottomTag('KERCH · KRASNODAR · LENINGRAD · SULINA · DNIPRO',t,s.t0+1.2);});
B('Ukraine hammered the Crimean Bridge twice','ib6',0.1,(t,l,s)=>{dim(.08);tag('4 · THREE FLASHPOINTS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('twice while burning','f310',0.1,(t,l,s)=>{dim(.08);});
B('and disrupting hundreds of ballistic missile orders deep inside Russia.','f16',0.1,(t,l,s)=>{dim(.08);});
B('orders deep inside','f26',0.1,(t,l,s)=>{dim(.08);});
B('Drones struck three merchant ships off Romania,','f35',0.1,(t,l,s)=>{dim(.08);});
B('pushing a NATO F-16 to shoot down an intruder over the Black Sea.','f13',0.1,(t,l,s)=>{dim(.08);});
B('an intruder over','f15',0.1,(t,l,s)=>{dim(.08);});
B('And the Kremlin answered by unveiling a touted one-thousand-kilometer missile','ib3',0.1,(t,l,s)=>{dim(.08);});
B('touted one thousand','ib4',0.1,(t,l,s)=>{dim(.08);});
B('while sending jet-powered drones straight after Western air defenses.','na12',0.1,(t,l,s)=>{dim(.08);});
B('after western air','na3',0.1,(t,l,s)=>{dim(.08);});
B('Three concrete flashpoints will tell us where this collision leads next.','kt3',0.1,(t,l,s)=>{dim(.08);});
B('this collision leads','kt4',0.1,(t,l,s)=>{dim(.08);});
S('First, the Kerch Strait bottleneck.',[36.55,45.28,9.4,9.8],(t,l,s)=>{neon(BRIDGE,t,s.t0+.2,.8,YL,{w:8});pin9([36.6,45.29],'RAIL SPAN → ROAD BYPASS?',t,s.t0+.6,RUC,{dy:-56});bottomTag('FLASHPOINT 1',t,s.t0+.6);});
B('squeezing every military convoy headed into Crimea.','f69',0.1,(t,l,s)=>{dim(.08);});
B('headed into crimea','f210',0.1,(t,l,s)=>{dim(.08);});
S('Second, NATO\'s Black Sea rules of engagement.',[30,44.6,5.8,6.1],(t,l,s)=>{ro(t,s.t0,{flag:'flag_ro'});liftId(BG_,t,s.t0+.1,NB,{h:5,fa:.4,lw:2});liftId(TR_,t,s.t0+.1,NB,{h:5,fa:.35,lw:2});pin9(P9.sul,'SULINA',t,s.t0+.4,YL,{dy:-56});mover('flagw_fighter_jet',[P9.fet,[29.4,44.6],[30.6,44.3]],t,s.t0+.6,2.0,NB,{L:70});bottomTag('FLASHPOINT 2 · PROTECT THE SHIPPING LANES?',t,s.t0+.6);});
B('watch whether alliance air patrols expand active interceptions','f28',0.1,(t,l,s)=>{dim(.08);});
B('active interceptions to','f39',0.1,(t,l,s)=>{dim(.08);});
B('commercial shipping lanes','f311',0.1,(t,l,s)=>{dim(.08);});
S('And third, Kamerton versus Russia\'s industrial bottlenecks.',[34,56,3.8,4.1],(t,l,s)=>{ru(t,s.t0,{fa:.35});ua(t,s.t0,{fa:.3});icon3('flagw_factory',P9.kir,80,t,s.t0+.4,{});pin9(P9.kir,'MOROZOV',t,s.t0+.5,RUC,{dy:-50});icon3('flagw_iskander',P9.bry,80,t,s.t0+.8,{});bottomTag('FLASHPOINT 3 · NEW MISSILES vs DAMAGED FACTORIES',t,s.t0+.6);});
B('Watch whether Moscow\'s newly announced one-thousand-kilometer missile actually reaches combat units','ia4',0.1,(t,l,s)=>{dim(.08);});
B('one thousand kilometer','f113',0.1,(t,l,s)=>{dim(.08);});
B('reaches combat units','f610',0.1,(t,l,s)=>{dim(.08);});
B('or whether Ukrainian strikes on facilities like the Morozov plant','f33',0.1,(t,l,s)=>{dim(.08);});
B('like the morozov','f111',0.1,(t,l,s)=>{dim(.08);});
B('russia\'s missile lines','f212',0.1,(t,l,s)=>{dim(.08);});
B('can announce new','f114',0.1,(t,l,s)=>{dim(.08);});
B('From Kerch to the Danube,','f29',0.1,(t,l,s)=>{dim(.08);});
B('and from Krasnodar to Leningrad,','f76',0.1,(t,l,s)=>{dim(.08);});
B('neither side is slowing down for winter.','ly4',0.1,(t,l,s)=>{dim(.08);});
B('This story is moving fast.','ib7',0.1,(t,l,s)=>{dim(.08);});
B('Subscribe to Northbound,','f34',0.1,(t,l,s)=>{dim(.08);});
B('and what it','xc3',0.1,(t,l,s)=>{dim(.08);});
