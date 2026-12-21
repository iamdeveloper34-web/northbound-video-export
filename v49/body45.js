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
Object.assign(P9,{bar:[20.23,44.66],bel:[20.46,44.82],val:[19.89,44.27],cac:[20.35,43.89],hag:[4.30,52.08],ros:[39.72,47.24],tag:[38.90,47.22],mar:[37.55,47.10],ber:[36.80,46.76],mel:[35.37,46.85],dzh:[34.40,45.71],sim:[34.10,44.95],alu:[34.41,44.67],kos:[37.71,48.53],zap:[35.14,47.84],krb:[36.55,45.30],ker:[36.47,45.36],tam:[36.72,45.21],sul:[29.65,45.16],cst:[28.65,44.17],fet:[27.83,44.38],ilsk:[38.57,44.84],pak:[38.17,46.05],kir:[30.99,59.87],bry:[34.36,53.24],lvi:[24.03,49.84],lut:[25.33,50.75],uzh:[22.30,48.62],kyv:[30.52,50.45],syn:[35.52,48.32],lym:[37.80,48.99],sev:[33.52,44.6],mos:[37.62,55.75],pry:[36.05,45.30],kam:[45.75,48.57]});
function ru(t,t0,o={}){liftId(RU_,t,t0,o.col||RUC,{h:6,fa:o.fa??.35,lw:2,flag:o.flag});}
function ua(t,t0,o={}){liftId(UA_,t,t0,o.col||YL,{h:5,fa:o.fa??.4,lw:2,flag:o.flag});}
function ro(t,t0,o={}){liftId(RO_,t,t0,o.col||NB,{h:6,fa:o.fa??.5,lw:3,flag:o.flag});}
function ringKm(ll,km,t,t0,col,o={}){const a=pr(ll),b=pr([ll[0],ll[1]+km/111]);ring9(ll,Math.hypot(a[0]-b[0],a[1]-b[1]),t,t0,col,o);}
function bottomTag(s,t,t0){if(t>t0)tagLbl(s,W/2,H-150,YL,A(t,t0,.3));}
function bm(ll,t,t0){const p=pr(ll);boom(p[0],p[1],t,t0);}
const BRIDGE=[[36.47,45.30],[36.55,45.30],[36.63,45.27],[36.72,45.21]];
const RS_='688';function rs(t,t0,o={}){liftId(RS_,t,t0,o.col||NB,{h:6,fa:o.fa??.5,lw:3,flag:o.flag});}
const R280=[P9.ros,P9.tag,P9.mar,P9.ber,P9.mel,[34.9,46.3],P9.dzh,P9.sim];
// ======================= NB31 =======================
// ---- HOOK ----
// ---- SERBIA ----
// ---- CRIMEA ----
// ---- UKRAINE ----

Object.assign(V,{bd1:['foot/v49/bd1.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],fl1:['foot/v49/fl1.mp4','FP-5 Flamingo missile launches, 20 Dec 2026 (type as claimed) · Fire Point chief designer on X'],fl3:['foot/v49/fl3.mp4','FP-5 Flamingo missile launches, 20 Dec 2026 (type as claimed) · Fire Point chief designer on X'],bb1:['foot/v49/bb1.mp4','Shockwave on a home CCTV camera, Barič area, 12 Dec 2026, 03:40 · CCTV via YouTube (MrDusanduxy)'],bb3:['foot/v49/bb3.mp4','Shockwave on a home CCTV camera, Barič area, 12 Dec 2026, 03:40 · CCTV via YouTube (MrDusanduxy)'],bh1:['foot/v49/bh1.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bh4:['foot/v49/bh4.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bk1:['foot/v49/bk1.mp4','Damaged houses, Barič, 12 Dec 2026 · NPZ / Video Plus'],ba1:['foot/v49/ba1.mp4','Fire after the blasts, Barič, Serbia, 12 Dec 2026 · eyewitness video (Instagram @majabezplana)'],ba8:['foot/v49/ba8.mp4','Fire after the blasts, Barič, Serbia, 12 Dec 2026 · eyewitness video (Instagram @majabezplana)'],hc2:['foot/v49/hc2.mp4','Ukrainian drone strikes on vehicles on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],hc8:['foot/v49/hc8.mp4','Ukrainian drone strikes on vehicles on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],sw1:['foot/v49/sw1.mp4','Ukrainian drone strike on a Crimean substation (archive), Jul 2026 · Unmanned Systems Forces'],fl2:['foot/v49/fl2.mp4','FP-5 Flamingo missile launches, 20 Dec 2026 (type as claimed) · Fire Point chief designer on X'],fl7:['foot/v49/fl7.mp4','FP-5 Flamingo missile launches, 20 Dec 2026 (type as claimed) · Fire Point chief designer on X'],hd1:['foot/v49/hd1.mp4','Strikes on trucks between Mariupol and Berdiansk, Dec 2026 · Ukrainian military intelligence (Prymary)'],hd10:['foot/v49/hd10.mp4','Strikes on trucks between Mariupol and Berdiansk, Dec 2026 · Ukrainian military intelligence (Prymary)'],te1:['foot/v49/te1.mp4','Stranded train at night, Crimea, 21 Dec 2026 · Exilenova+ via Facebook · location as claimed'],bd2:['foot/v49/bd2.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],hc1:['foot/v49/hc1.mp4','Ukrainian drone strikes on vehicles on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],ha1:['foot/v49/ha1.mp4','Burning trucks on the R-280 highway, 7 Dec 2026 · dashcam via Exilenova+'],ha4:['foot/v49/ha4.mp4','Burning trucks on the R-280 highway, 7 Dec 2026 · dashcam via Exilenova+'],bh2:['foot/v49/bh2.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bh10:['foot/v49/bh10.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bh17:['foot/v49/bh17.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bc1:['foot/v49/bc1.mp4','Flash seen on CCTV in Banovići, Bosnia (~140 km away), 12 Dec 2026, 03:40 · CCTV via YouTube'],pa1:['foot/v49/pa1.mp4','Prva Iskra Namenska plant (archive), 2019 · company film'],pa4:['foot/v49/pa4.mp4','Prva Iskra Namenska plant (archive), 2019 · company film'],bd3:['foot/v49/bd3.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],bd5:['foot/v49/bd5.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],bc2:['foot/v49/bc2.mp4','Flash seen on CCTV in Banovići, Bosnia (~140 km away), 12 Dec 2026, 03:40 · CCTV via YouTube'],bc4:['foot/v49/bc4.mp4','Flash seen on CCTV in Banovići, Bosnia (~140 km away), 12 Dec 2026, 03:40 · CCTV via YouTube'],be1:['foot/v49/be1.mp4','Unidentified object on CCTV, 12 Dec 2026, 03:41 · posted by Stojković on X · UNVERIFIED'],bk5:['foot/v49/bk5.mp4','Damaged houses, Barič, 12 Dec 2026 · NPZ / Video Plus'],bc3:['foot/v49/bc3.mp4','Flash seen on CCTV in Banovići, Bosnia (~140 km away), 12 Dec 2026, 03:40 · CCTV via YouTube'],ba2:['foot/v49/ba2.mp4','Fire after the blasts, Barič, Serbia, 12 Dec 2026 · eyewitness video (Instagram @majabezplana)'],ba7:['foot/v49/ba7.mp4','Fire after the blasts, Barič, Serbia, 12 Dec 2026 · eyewitness video (Instagram @majabezplana)'],bf1:['foot/v49/bf1.mp4','Blast captured on a house CCTV camera, Serbia, 12 Dec 2026 · CCTV via YouTube (SerbskayaDachnica)'],bf2:['foot/v49/bf2.mp4','Blast captured on a house CCTV camera, Serbia, 12 Dec 2026 · CCTV via YouTube (SerbskayaDachnica)'],bg1:['foot/v49/bg1.mp4','Shockwave inside a house in Vranić (~7.5 km away), 12 Dec 2026 · eyewitness video (YouTube, David Smakić)'],bg2:['foot/v49/bg2.mp4','Shockwave inside a house in Vranić (~7.5 km away), 12 Dec 2026 · eyewitness video (YouTube, David Smakić)'],ca1:['foot/v49/ca1.mp4','Serbian fire-and-rescue commander at the scene, Barič, 12 Dec 2026 · Serbian Interior Ministry (MUP)'],bj1:['foot/v49/bj1.mp4','Rescuers in the ruins, Barič, 13 Dec 2026 · video (mmijatovic)'],bl1:['foot/v49/bl1.mp4','Damaged houses and wrecked cars, Barič, 12 Dec 2026 · NPZ / Video Plus'],bm1:['foot/v49/bm1.mp4','Evacuees at a shelter, Belgrade Fair, 14 Dec 2026 · Insajder'],bm2:['foot/v49/bm2.mp4','Evacuees at a shelter, Belgrade Fair, 14 Dec 2026 · Insajder'],bh3:['foot/v49/bh3.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bh9:['foot/v49/bh9.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bi1:['foot/v49/bi1.mp4','Fires at the plant on a drone controller screen, Barič, morning of 12 Dec 2026 · video (mmijatovic)'],bk10:['foot/v49/bk10.mp4','Damaged houses, Barič, 12 Dec 2026 · NPZ / Video Plus'],bh13:['foot/v49/bh13.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bk2:['foot/v49/bk2.mp4','Damaged houses, Barič, 12 Dec 2026 · NPZ / Video Plus'],bk12:['foot/v49/bk12.mp4','Damaged houses, Barič, 12 Dec 2026 · NPZ / Video Plus'],bk6:['foot/v49/bk6.mp4','Damaged houses, Barič, 12 Dec 2026 · NPZ / Video Plus'],bh5:['foot/v49/bh5.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bh19:['foot/v49/bh19.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],lv1:['foot/v49/lv1.mp4','Sergey Lavrov and Aleksandar Vučić, Belgrade (archive), Oct 2021 · Russian MFA'],lv4:['foot/v49/lv4.mp4','Sergey Lavrov and Aleksandar Vučić, Belgrade (archive), Oct 2021 · Russian MFA'],pa2:['foot/v49/pa2.mp4','Prva Iskra Namenska plant (archive), 2019 · company film'],pa3:['foot/v49/pa3.mp4','Prva Iskra Namenska plant (archive), 2019 · company film'],ka1:['foot/v49/ka1.mp4','Krušik munitions factory, Valjevo (archive), Mar 2020 · Serbian MoD'],sl1:['foot/v49/sl1.mp4','Sloboda factory, Čačak (archive), Mar 2024 · Serbian MoD'],sl6:['foot/v49/sl6.mp4','Sloboda factory, Čačak (archive), Mar 2024 · Serbian MoD'],bl4:['foot/v49/bl4.mp4','Damaged houses and wrecked cars, Barič, 12 Dec 2026 · NPZ / Video Plus'],bl3:['foot/v49/bl3.mp4','Damaged houses and wrecked cars, Barič, 12 Dec 2026 · NPZ / Video Plus'],sl2:['foot/v49/sl2.mp4','Sloboda factory, Čačak (archive), Mar 2024 · Serbian MoD'],sl3:['foot/v49/sl3.mp4','Sloboda factory, Čačak (archive), Mar 2024 · Serbian MoD'],bd4:['foot/v49/bd4.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],bd13:['foot/v49/bd13.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],bd6:['foot/v49/bd6.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],bk3:['foot/v49/bk3.mp4','Damaged houses, Barič, 12 Dec 2026 · NPZ / Video Plus'],bl2:['foot/v49/bl2.mp4','Damaged houses and wrecked cars, Barič, 12 Dec 2026 · NPZ / Video Plus'],bl10:['foot/v49/bl10.mp4','Damaged houses and wrecked cars, Barič, 12 Dec 2026 · NPZ / Video Plus'],bh6:['foot/v49/bh6.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bh21:['foot/v49/bh21.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bm8:['foot/v49/bm8.mp4','Evacuees at a shelter, Belgrade Fair, 14 Dec 2026 · Insajder'],bm9:['foot/v49/bm9.mp4','Evacuees at a shelter, Belgrade Fair, 14 Dec 2026 · Insajder'],bk4:['foot/v49/bk4.mp4','Damaged houses, Barič, 12 Dec 2026 · NPZ / Video Plus'],bk9:['foot/v49/bk9.mp4','Damaged houses, Barič, 12 Dec 2026 · NPZ / Video Plus'],bk11:['foot/v49/bk11.mp4','Damaged houses, Barič, 12 Dec 2026 · NPZ / Video Plus'],bh7:['foot/v49/bh7.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bh11:['foot/v49/bh11.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bh22:['foot/v49/bh22.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bj2:['foot/v49/bj2.mp4','Rescuers in the ruins, Barič, 13 Dec 2026 · video (mmijatovic)'],bh8:['foot/v49/bh8.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bh23:['foot/v49/bh23.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bh20:['foot/v49/bh20.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],ba3:['foot/v49/ba3.mp4','Fire after the blasts, Barič, Serbia, 12 Dec 2026 · eyewitness video (Instagram @majabezplana)'],bd10:['foot/v49/bd10.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],bd7:['foot/v49/bd7.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],bh14:['foot/v49/bh14.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bh16:['foot/v49/bh16.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bh18:['foot/v49/bh18.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],cb1:['foot/v49/cb1.mp4','Aleksandar Čupić, Speaker of Parliament and acting President of Serbia, 19 Dec 2026 · National Assembly of Serbia'],lv3:['foot/v49/lv3.mp4','Sergey Lavrov and Aleksandar Vučić, Belgrade (archive), Oct 2021 · Russian MFA'],lv5:['foot/v49/lv5.mp4','Sergey Lavrov and Aleksandar Vučić, Belgrade (archive), Oct 2021 · Russian MFA'],bl8:['foot/v49/bl8.mp4','Damaged houses and wrecked cars, Barič, 12 Dec 2026 · NPZ / Video Plus'],bl7:['foot/v49/bl7.mp4','Damaged houses and wrecked cars, Barič, 12 Dec 2026 · NPZ / Video Plus'],bl6:['foot/v49/bl6.mp4','Damaged houses and wrecked cars, Barič, 12 Dec 2026 · NPZ / Video Plus'],td1:['foot/v49/td1.mp4','Candlelight at home during the blackout, Crimea, 20 Dec 2026 · resident video (Instagram)'],td2:['foot/v49/td2.mp4','Candlelight at home during the blackout, Crimea, 20 Dec 2026 · resident video (Instagram)'],bh12:['foot/v49/bh12.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],bk8:['foot/v49/bk8.mp4','Damaged houses, Barič, 12 Dec 2026 · NPZ / Video Plus'],bk7:['foot/v49/bk7.mp4','Damaged houses, Barič, 12 Dec 2026 · NPZ / Video Plus'],ba13:['foot/v49/ba13.mp4','Fire after the blasts, Barič, Serbia, 12 Dec 2026 · eyewitness video (Instagram @majabezplana)'],ka3:['foot/v49/ka3.mp4','Krušik munitions factory, Valjevo (archive), Mar 2020 · Serbian MoD'],ka5:['foot/v49/ka5.mp4','Krušik munitions factory, Valjevo (archive), Mar 2020 · Serbian MoD'],ka4:['foot/v49/ka4.mp4','Krušik munitions factory, Valjevo (archive), Mar 2020 · Serbian MoD'],bd11:['foot/v49/bd11.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],bl5:['foot/v49/bl5.mp4','Damaged houses and wrecked cars, Barič, 12 Dec 2026 · NPZ / Video Plus'],bl11:['foot/v49/bl11.mp4','Damaged houses and wrecked cars, Barič, 12 Dec 2026 · NPZ / Video Plus'],bl9:['foot/v49/bl9.mp4','Damaged houses and wrecked cars, Barič, 12 Dec 2026 · NPZ / Video Plus'],mg1:['foot/v49/mg1.mp4','Robert "Magyar" Brovdi, Unmanned Systems Forces commander (archive), May 2026 · USF'],mg3:['foot/v49/mg3.mp4','Robert "Magyar" Brovdi, Unmanned Systems Forces commander (archive), May 2026 · USF'],sw2:['foot/v49/sw2.mp4','Ukrainian drone strike on a Crimean substation (archive), Jul 2026 · Unmanned Systems Forces'],sw4:['foot/v49/sw4.mp4','Ukrainian drone strike on a Crimean substation (archive), Jul 2026 · Unmanned Systems Forces'],sw5:['foot/v49/sw5.mp4','Ukrainian drone strike on a Crimean substation (archive), Jul 2026 · Unmanned Systems Forces'],cc1:['foot/v49/cc1.mp4','Robert "Magyar" Brovdi, Unmanned Systems Forces commander · interview with the Kyiv Independent, Dec 2026'],ac1:['foot/v49/ac1.mp4','Ukrainian strikes on a Pantsir system and decoys, Crimea (archive), Jun 2026 · Unmanned Systems Forces'],sx2:['foot/v49/sx2.mp4','Ukrainian drone strikes on Crimean substations (archive), 21–22 Jul 2026 · Unmanned Systems Forces'],ac13:['foot/v49/ac13.mp4','Ukrainian strikes on a Pantsir system and decoys, Crimea (archive), Jun 2026 · Unmanned Systems Forces'],aa1:['foot/v49/aa1.mp4','Ukrainian strikes on Russian air defences in Crimea (archive), Jul 2026 · Unmanned Systems Forces'],aa6:['foot/v49/aa6.mp4','Ukrainian strikes on Russian air defences in Crimea (archive), Jul 2026 · Unmanned Systems Forces'],ab1:['foot/v49/ab1.mp4','Ukrainian strikes on Russian air defences in Crimea (archive), Jun 2026 · Unmanned Systems Forces'],ac2:['foot/v49/ac2.mp4','Ukrainian strikes on a Pantsir system and decoys, Crimea (archive), Jun 2026 · Unmanned Systems Forces'],ac3:['foot/v49/ac3.mp4','Ukrainian strikes on a Pantsir system and decoys, Crimea (archive), Jun 2026 · Unmanned Systems Forces'],ac8:['foot/v49/ac8.mp4','Ukrainian strikes on a Pantsir system and decoys, Crimea (archive), Jun 2026 · Unmanned Systems Forces'],ab2:['foot/v49/ab2.mp4','Ukrainian strikes on Russian air defences in Crimea (archive), Jun 2026 · Unmanned Systems Forces'],aa2:['foot/v49/aa2.mp4','Ukrainian strikes on Russian air defences in Crimea (archive), Jul 2026 · Unmanned Systems Forces'],aa5:['foot/v49/aa5.mp4','Ukrainian strikes on Russian air defences in Crimea (archive), Jul 2026 · Unmanned Systems Forces'],ab3:['foot/v49/ab3.mp4','Ukrainian strikes on Russian air defences in Crimea (archive), Jun 2026 · Unmanned Systems Forces'],ac4:['foot/v49/ac4.mp4','Ukrainian strikes on a Pantsir system and decoys, Crimea (archive), Jun 2026 · Unmanned Systems Forces'],ac6:['foot/v49/ac6.mp4','Ukrainian strikes on a Pantsir system and decoys, Crimea (archive), Jun 2026 · Unmanned Systems Forces'],ac5:['foot/v49/ac5.mp4','Ukrainian strikes on a Pantsir system and decoys, Crimea (archive), Jun 2026 · Unmanned Systems Forces'],fl5:['foot/v49/fl5.mp4','FP-5 Flamingo missile launches, 20 Dec 2026 (type as claimed) · Fire Point chief designer on X'],np1:['foot/v49/np1.mp4','Long Neptune missile launch (archive), Nov 2025 · Ukrainian President\'s Office'],fm1:['foot/v49/fm1.mp4','FP-5 Flamingo missile launches (archive), 16 Dec 2026 · Fire Point chief designer on X'],fl4:['foot/v49/fl4.mp4','FP-5 Flamingo missile launches, 20 Dec 2026 (type as claimed) · Fire Point chief designer on X'],fl8:['foot/v49/fl8.mp4','FP-5 Flamingo missile launches, 20 Dec 2026 (type as claimed) · Fire Point chief designer on X'],sw3:['foot/v49/sw3.mp4','Ukrainian drone strike on a Crimean substation (archive), Jul 2026 · Unmanned Systems Forces'],sx1:['foot/v49/sx1.mp4','Ukrainian drone strikes on Crimean substations (archive), 21–22 Jul 2026 · Unmanned Systems Forces'],sx6:['foot/v49/sx6.mp4','Ukrainian drone strikes on Crimean substations (archive), 21–22 Jul 2026 · Unmanned Systems Forces'],ta1:['foot/v49/ta1.mp4','Trolleybuses stopped during the blackout, Simferopol, 20 Dec 2026 · Pervy Sevastopolsky via Crimean Wind'],ta4:['foot/v49/ta4.mp4','Trolleybuses stopped during the blackout, Simferopol, 20 Dec 2026 · Pervy Sevastopolsky via Crimean Wind'],tc1:['foot/v49/tc1.mp4','Dark seafront during the blackout, Alushta, Dec 2026 · resident video (Instagram)'],td3:['foot/v49/td3.mp4','Candlelight at home during the blackout, Crimea, 20 Dec 2026 · resident video (Instagram)'],td4:['foot/v49/td4.mp4','Candlelight at home during the blackout, Crimea, 20 Dec 2026 · resident video (Instagram)'],tb1:['foot/v49/tb1.mp4','Dark streets during the blackout, Sevastopol, 20 Dec 2026 · resident video (Instagram)'],tb2:['foot/v49/tb2.mp4','Dark streets during the blackout, Sevastopol, 20 Dec 2026 · resident video (Instagram)'],sx4:['foot/v49/sx4.mp4','Ukrainian drone strikes on Crimean substations (archive), 21–22 Jul 2026 · Unmanned Systems Forces'],sx7:['foot/v49/sx7.mp4','Ukrainian drone strikes on Crimean substations (archive), 21–22 Jul 2026 · Unmanned Systems Forces'],aa3:['foot/v49/aa3.mp4','Ukrainian strikes on Russian air defences in Crimea (archive), Jul 2026 · Unmanned Systems Forces'],aa4:['foot/v49/aa4.mp4','Ukrainian strikes on Russian air defences in Crimea (archive), Jul 2026 · Unmanned Systems Forces'],hb1:['foot/v49/hb1.mp4','Truck hit on the R-280 near Mariupol, 12 Dec 2026 · dashcam via NOELREPORTS'],hb5:['foot/v49/hb5.mp4','Truck hit on the R-280 near Mariupol, 12 Dec 2026 · dashcam via NOELREPORTS'],ha2:['foot/v49/ha2.mp4','Burning trucks on the R-280 highway, 7 Dec 2026 · dashcam via Exilenova+'],ha3:['foot/v49/ha3.mp4','Burning trucks on the R-280 highway, 7 Dec 2026 · dashcam via Exilenova+'],he5:['foot/v49/he5.mp4','Russian mobile fire group on the highway near Berdiansk, 18 Dec 2026 · dashcam via Andriushchenko Time'],he1:['foot/v49/he1.mp4','Russian mobile fire group on the highway near Berdiansk, 18 Dec 2026 · dashcam via Andriushchenko Time'],he2:['foot/v49/he2.mp4','Russian mobile fire group on the highway near Berdiansk, 18 Dec 2026 · dashcam via Andriushchenko Time'],he3:['foot/v49/he3.mp4','Russian mobile fire group on the highway near Berdiansk, 18 Dec 2026 · dashcam via Andriushchenko Time'],hc6:['foot/v49/hc6.mp4','Ukrainian drone strikes on vehicles on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],he6:['foot/v49/he6.mp4','Russian mobile fire group on the highway near Berdiansk, 18 Dec 2026 · dashcam via Andriushchenko Time'],he4:['foot/v49/he4.mp4','Russian mobile fire group on the highway near Berdiansk, 18 Dec 2026 · dashcam via Andriushchenko Time'],hd3:['foot/v49/hd3.mp4','Strikes on trucks between Mariupol and Berdiansk, Dec 2026 · Ukrainian military intelligence (Prymary)'],hd7:['foot/v49/hd7.mp4','Strikes on trucks between Mariupol and Berdiansk, Dec 2026 · Ukrainian military intelligence (Prymary)'],hb2:['foot/v49/hb2.mp4','Truck hit on the R-280 near Mariupol, 12 Dec 2026 · dashcam via NOELREPORTS'],hb3:['foot/v49/hb3.mp4','Truck hit on the R-280 near Mariupol, 12 Dec 2026 · dashcam via NOELREPORTS'],hc3:['foot/v49/hc3.mp4','Ukrainian drone strikes on vehicles on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],hc12:['foot/v49/hc12.mp4','Ukrainian drone strikes on vehicles on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],hc4:['foot/v49/hc4.mp4','Ukrainian drone strikes on vehicles on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],hc11:['foot/v49/hc11.mp4','Ukrainian drone strikes on vehicles on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],fa1:['foot/v49/fa1.mp4','Queue at a petrol station, Sevastopol, 20 Dec 2026 · resident video (Instagram)'],fa4:['foot/v49/fa4.mp4','Queue at a petrol station, Sevastopol, 20 Dec 2026 · resident video (Instagram)'],fb1:['foot/v49/fb1.mp4','TES petrol station with no fuel prices, Sevastopol, 19 Dec 2026 · resident video (Facebook)'],fa2:['foot/v49/fa2.mp4','Queue at a petrol station, Sevastopol, 20 Dec 2026 · resident video (Instagram)'],fa3:['foot/v49/fa3.mp4','Queue at a petrol station, Sevastopol, 20 Dec 2026 · resident video (Instagram)'],te2:['foot/v49/te2.mp4','Stranded train at night, Crimea, 21 Dec 2026 · Exilenova+ via Facebook · location as claimed'],te6:['foot/v49/te6.mp4','Stranded train at night, Crimea, 21 Dec 2026 · Exilenova+ via Facebook · location as claimed'],te5:['foot/v49/te5.mp4','Stranded train at night, Crimea, 21 Dec 2026 · Exilenova+ via Facebook · location as claimed'],fb4:['foot/v49/fb4.mp4','TES petrol station with no fuel prices, Sevastopol, 19 Dec 2026 · resident video (Facebook)'],tf4:['foot/v49/tf4.mp4','Passengers transferring between trains, Crimea, 21 Dec 2026 · ChP Crimea · location as claimed'],hd4:['foot/v49/hd4.mp4','Strikes on trucks between Mariupol and Berdiansk, Dec 2026 · Ukrainian military intelligence (Prymary)'],hd2:['foot/v49/hd2.mp4','Strikes on trucks between Mariupol and Berdiansk, Dec 2026 · Ukrainian military intelligence (Prymary)'],hd6:['foot/v49/hd6.mp4','Strikes on trucks between Mariupol and Berdiansk, Dec 2026 · Ukrainian military intelligence (Prymary)'],ja1:['foot/v49/ja1.mp4','Night Shahed shoot-downs, 21 Dec 2026 · Air Command East, Ukrainian Air Force'],ja4:['foot/v49/ja4.mp4','Night Shahed shoot-downs, 21 Dec 2026 · Air Command East, Ukrainian Air Force'],jb1:['foot/v49/jb1.mp4','Stinger shoot-down of a Russian drone, 11 Dec 2026 · 223rd brigade via NOELREPORTS'],jb2:['foot/v49/jb2.mp4','Stinger shoot-down of a Russian drone, 11 Dec 2026 · 223rd brigade via NOELREPORTS'],jb3:['foot/v49/jb3.mp4','Stinger shoot-down of a Russian drone, 11 Dec 2026 · 223rd brigade via NOELREPORTS'],ia1:['foot/v49/ia1.mp4','Interceptor drones hitting Shaheds, 15 Dec 2026 · 412th Nemesis unit'],ja2:['foot/v49/ja2.mp4','Night Shahed shoot-downs, 21 Dec 2026 · Air Command East, Ukrainian Air Force'],ib1:['foot/v49/ib1.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine, 21st brigade'],ib5:['foot/v49/ib5.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine, 21st brigade'],ib9:['foot/v49/ib9.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine, 21st brigade'],ko1:['foot/v49/ko1.mp4','Drone strikes near Kostyantynivka, Dec 2026 · 28th Mechanised Brigade'],ko4:['foot/v49/ko4.mp4','Drone strikes near Kostyantynivka, Dec 2026 · 28th Mechanised Brigade'],bh15:['foot/v49/bh15.mp4','Destroyed Prva Iskra plant and homes, Barič, 13 Dec 2026 · drone video (NikolasViews)'],ja5:['foot/v49/ja5.mp4','Night Shahed shoot-downs, 21 Dec 2026 · Air Command East, Ukrainian Air Force'],hb6:['foot/v49/hb6.mp4','Truck hit on the R-280 near Mariupol, 12 Dec 2026 · dashcam via NOELREPORTS'],bd12:['foot/v49/bd12.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],bd14:['foot/v49/bd14.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],bd8:['foot/v49/bd8.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],bd9:['foot/v49/bd9.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],ja3:['foot/v49/ja3.mp4','Night Shahed shoot-downs, 21 Dec 2026 · Air Command East, Ukrainian Air Force'],fl6:['foot/v49/fl6.mp4','FP-5 Flamingo missile launches, 20 Dec 2026 (type as claimed) · Fire Point chief designer on X'],bd15:['foot/v49/bd15.mp4','Fire on the horizon seen from a hill, Obrenovac area, 12 Dec 2026, ~03:50 · eyewitness video (YouTube, MareLg)'],hb4:['foot/v49/hb4.mp4','Truck hit on the R-280 near Mariupol, 12 Dec 2026 · dashcam via NOELREPORTS'],ib8:['foot/v49/ib8.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine, 21st brigade'],ib6:['foot/v49/ib6.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine, 21st brigade'],ib4:['foot/v49/ib4.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine, 21st brigade'],ib3:['foot/v49/ib3.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine, 21st brigade'],ib2:['foot/v49/ib2.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine, 21st brigade'],ib7:['foot/v49/ib7.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine, 21st brigade'],tc2:['foot/v49/tc2.mp4','Dark seafront during the blackout, Alushta, Dec 2026 · resident video (Instagram)'],hd5:['foot/v49/hd5.mp4','Strikes on trucks between Mariupol and Berdiansk, Dec 2026 · Ukrainian military intelligence (Prymary)'],hd9:['foot/v49/hd9.mp4','Strikes on trucks between Mariupol and Berdiansk, Dec 2026 · Ukrainian military intelligence (Prymary)']});
B('Massive Europe Explosives Blast Tied to Russia','bd1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('As Ukraine Launches Operation','fl1',0.1,(t,l,s)=>{dim(.08);});
B('griffin\'s claws two','fl3',0.1,(t,l,s)=>{dim(.08);});
S('Two shocks just collided across Europe and the Black Sea',[28,47,4.4,4.7],(t,l,s)=>{rs(t,s.t0,{flag:'flag_rs'});ua(t,s.t0+.1,{fa:.3});ru(t,s.t0+.1,{fa:.25});ping(P9.bar,t,s.t0+.6,RUC,60);pin9(P9.bar,'BARIČ · SERBIA',t,s.t0+.7,RUC,{dy:-56});ping(P9.sev,t,s.t0+1.3,YL,60);pin9(P9.sev,'CRIMEA',t,s.t0+1.4,YL,{dy:56});neon([P9.bar,[27,46.5],P9.sev],t,s.t0+1.0,1.4,'#ffffff',{w:4,dash:[12,9]});bottomTag('12 DEC → 21 DEC 2026 · TWO FRONTS, ONE WAR',t,s.t0+1.6);},{sx:[[0,'whoosh_long',-20]]});
B('they expose a war that has jumped far beyond traditional front lines.','bb1',0.1,(t,l,s)=>{dim(.08);});
B('beyond traditional front','bb3',0.1,(t,l,s)=>{dim(.08);});
B('In Serbia, European prosecutors are arriving in Belgrade today','bh1',0.1,(t,l,s)=>{dim(.08);});
B('in belgrade today','bh4',0.1,(t,l,s)=>{dim(.08);});
B('linked Russia\'s military spy agency','bk1',0.1,(t,l,s)=>{dim(.08);});
B('catastrophic explosives plant blast felt seven hundred kilometers away.','ba1',0.1,(t,l,s)=>{dim(.08);});
B('felt seven hundred','ba8',0.1,(t,l,s)=>{dim(.08);});
B('At the same moment, Ukraine\'s drone commander lifted the curtain','hc2',0.1,(t,l,s)=>{dim(.08);});
B('lifted the curtain','hc8',0.1,(t,l,s)=>{dim(.08);});
B('called Operation "Griffin\'s Claws".','sw1',0.1,(t,l,s)=>{dim(.08);});
S('a four-layered siege that just plunged occupied Crimea into a total blackout,',[34.5,45.4,7.2,7.6],(t,l,s)=>{ua(t,s.t0,{fa:.35});ru(t,s.t0,{fa:.3});pin9(P9.sim,'OCCUPIED CRIMEA',t,s.t0+.4,'#ffffff',{dy:-56});pingsIn([33.4,44.5,36.4,45.9],8,t,s.t0+.8,YL,22,.25);bottomTag('OPERATION "GRIFFIN\'S CLAWS" · UKRAINE\'S UNMANNED SYSTEMS FORCES',t,s.t0+1.2);});
B('unleashed homegrown cruise missiles through blinded Russian radars,','fl2',0.1,(t,l,s)=>{dim(.08);});
B('missiles through blinded','fl7',0.1,(t,l,s)=>{dim(.08);});
B('and funneled Moscow\'s military convoys straight into a deadly highway trap.','hd1',0.1,(t,l,s)=>{dim(.08);});
B('straight into a','hd10',0.1,(t,l,s)=>{dim(.08);});
B('Forget the bridge headlines you have already seen.','te1',0.1,(t,l,s)=>{dim(.08);});
B('What is unfolding inside Europe\'s munitions heartland','bd2',0.1,(t,l,s)=>{dim(.08);});
B('and behind Russia\'s southern supply lines','hc1',0.1,(t,l,s)=>{dim(.08);});
B('is a completely different level of escalation.','ha1',0.1,(t,l,s)=>{dim(.08);});
B('of escalation start','ha4',0.1,(t,l,s)=>{dim(.08);});
S('Start outside Belgrade, where European investigators',[20.35,44.72,8.6,9.0],(t,l,s)=>{rs(t,s.t0,{fa:.3});pin9(P9.bel,'BELGRADE',t,s.t0+.4,'#ffffff',{dy:-56});ping(P9.bar,t,s.t0+.9,RUC,60);pin9(P9.bar,'BARIČ · PRVA ISKRA PLANT',t,s.t0+1.0,RUC,{dy:56});ruler(P9.bel,P9.bar,'~20 KM',t,s.t0+1.4,YL);bottomTag('OBRENOVAC MUNICIPALITY · SOUTH-WEST OF BELGRADE',t,s.t0+1.6);});
B('what could become the deadliest suspected sabotage operation','bh2',0.1,(t,l,s)=>{dim(.08);});
B('sabotage operation on','bh10',0.1,(t,l,s)=>{dim(.08);});
B('since twenty twenty','bh17',0.1,(t,l,s)=>{dim(.08);});
B('Before dawn on December twelfth,','bc1',0.1,(t,l,s)=>{dim(.08);tag('1 · THE BLAST IN SERBIA',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('a chain reaction tore through the state-owned Prva Iskra explosives factory','pa1',0.1,(t,l,s)=>{dim(.08);});
B('owned prva iskra','pa4',0.1,(t,l,s)=>{dim(.08);});
B('in the town of Baric,','bd3',0.1,(t,l,s)=>{dim(.08);});
B('of the serbian','bd5',0.1,(t,l,s)=>{dim(.08);});
B('More than ten massive detonations erupted inside fifteen minutes.','bc2',0.1,(t,l,s)=>{dim(.08);});
B('inside fifteen minutes','bc4',0.1,(t,l,s)=>{dim(.08);});
B('Local residents reported hearing a strange swooshing sound','be1',0.1,(t,l,s)=>{dim(.08);});
B('strange swooshing sound','bk5',0.1,(t,l,s)=>{dim(.08);});
B('right before the sky lit up','bc3',0.1,(t,l,s)=>{dim(.08);});
B('and a towering mushroom cloud rose thirty kilometers into view.','ba2',0.1,(t,l,s)=>{dim(.08);});
B('rose thirty kilometers','ba7',0.1,(t,l,s)=>{dim(.08);});
S('Seismographs recorded tremors peaking at magnitude two point eight,',[20.5,45.2,5.0,5.3],(t,l,s)=>{rs(t,s.t0,{flag:'flag_rs'});bm(P9.bar,t,s.t0+.3);ringKm(P9.bar,700,t,s.t0+.8,RUC,{dash:[14,10]});pin9(P9.bar,'BARIČ',t,s.t0+.5,RUC,{dy:-56});bigLbl('M 2.8 · 700 KM?',[20.4,50.6],t,s.t0+1.4,{size:92});bottomTag('REPORTED FIGURES · NOT INDEPENDENTLY VERIFIED',t,s.t0+1.8);});
B('Analysts estimated the explosive yield','bf1',0.1,(t,l,s)=>{dim(.08);});
B('point five kilotons','bf2',0.1,(t,l,s)=>{dim(.08);});
B('comparable to a tactical-scale blast','bg1',0.1,(t,l,s)=>{dim(.08);});
B('ripping through an','bg2',0.1,(t,l,s)=>{dim(.08);});
B('It is a huge explosion, a series','ca1',0.1,(t,l,s)=>{dim(.08);sub2('"It is a huge explosion — a series of very powerful detonations','that damaged a very large part of Barič."',t,s.t0+0.3);sub2('"There are very many injured. It is feared there are also dead —','that I cannot confirm yet."',t,s.t0+12.2);});
B('At least sixteen people were killed,','bj1',0.1,(t,l,s)=>{dim(.08);});
B('more than one thousand seven hundred were injured,','bl1',0.1,(t,l,s)=>{dim(.08);});
B('and six thousand residents were forced from their homes.','bm1',0.1,(t,l,s)=>{dim(.08);});
B('forced from their','bm2',0.1,(t,l,s)=>{dim(.08);});
B('For days, officials weighed whether this was a horrific industrial accident','bh3',0.1,(t,l,s)=>{dim(.08);});
B('was a horrific','bh9',0.1,(t,l,s)=>{dim(.08);});
B('or an act of war.','bi1',0.1,(t,l,s)=>{dim(.08);});
S('Now, preliminary United States intelligence assessments shared with European allies',[30,50,4.0,4.3],(t,l,s)=>{rs(t,s.t0,{flag:'flag_rs'});ru(t,s.t0+.1,{fa:.3});pin9(P9.mos,'MOSCOW · GRU',t,s.t0+.5,RUC,{dy:-56});pin9(P9.bar,'BARIČ',t,s.t0+.6,RUC,{dy:56});neon([P9.mos,[30,49],P9.bar],t,s.t0+.9,1.6,RUC,{w:5,dash:[14,9]});bigLbl('PRELIMINARY US ASSESSMENT',[24,55.5],t,s.t0+1.6,{size:72});bottomTag('NYT / RFE/RL · 19 DEC 2026 · NO EVIDENCE RELEASED',t,s.t0+2.0);});
B('the gru as the force','bk10',0.1,(t,l,s)=>{dim(.08);});
B('as the force behind the explosions','bh13',0.1,(t,l,s)=>{dim(.08);});
B('and briefings indicate the Prva Iskra complex had already appeared','bk2',0.1,(t,l,s)=>{dim(.08);});
B('had already appeared','bk12',0.1,(t,l,s)=>{dim(.08);});
B('list of potential','bk6',0.1,(t,l,s)=>{dim(.08);});
B('Why would Moscow allegedly strike a factory inside Serbia,','bh5',0.1,(t,l,s)=>{dim(.08);tag('2 · WHY SERBIA?',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('factory inside serbia','bh19',0.1,(t,l,s)=>{dim(.08);});
B('a Kremlin-friendly nation that refused to join European Union sanctions?','lv1',0.1,(t,l,s)=>{dim(.08);});
B('join european union','lv4',0.1,(t,l,s)=>{dim(.08);});
S('Follow the supply chain.',[20.2,44.3,8.0,8.3],(t,l,s)=>{rs(t,s.t0,{fa:.3});icon3('flagw_factory',P9.bar,80,t,s.t0+.2,{});pin9(P9.bar,'PRVA ISKRA · EXPLOSIVES',t,s.t0+.3,RUC,{dy:-60});icon3('flagw_factory',P9.val,70,t,s.t0+.9,{});pin9(P9.val,'KRUŠIK · VALJEVO',t,s.t0+1.0,YL,{dy:60});icon3('flagw_factory',P9.cac,70,t,s.t0+1.5,{});pin9(P9.cac,'SLOBODA · ČAČAK',t,s.t0+1.6,YL,{dy:60});neon([P9.bar,P9.val],t,s.t0+1.2,.8,YL,{w:4,dash:[10,8]});neon([P9.bar,P9.cac],t,s.t0+1.8,.8,YL,{w:4,dash:[10,8]});bottomTag('EXPLOSIVES → ARTILLERY SHELLS',t,s.t0+2.0);});
B('Prva Iskra is one of Europe\'s largest producers','pa2',0.1,(t,l,s)=>{dim(.08);});
B('of tnt and','pa3',0.1,(t,l,s)=>{dim(.08);});
B('supplying the energetic materials packed into artillery shells','ka1',0.1,(t,l,s)=>{dim(.08);});
B('by Serbia\'s main munitions makers, Krusik and Sloboda.','sl1',0.1,(t,l,s)=>{dim(.08);});
B('krusik and sloboda','sl6',0.1,(t,l,s)=>{dim(.08);});
B('Russian intelligence previously accused those Serbian firms','bl4',0.1,(t,l,s)=>{dim(.08);});
B('those serbian firms','bl3',0.1,(t,l,s)=>{dim(.08);});
B('ammunition to Ukraine through third countries.','sl2',0.1,(t,l,s)=>{dim(.08);});
B('third countries belgrade','sl3',0.1,(t,l,s)=>{dim(.08);});
S('Belgrade halted arms exports in June twenty twenty-five',[24,47,5.0,5.3],(t,l,s)=>{rs(t,s.t0,{flag:'flag_rs'});ua(t,s.t0+.2,{flag:'flag_ua'});neon([P9.bel,[24,47],[30.5,50.4]],t,s.t0+.8,1.2,GR,{w:4,dash:[10,8]});bigLbl('NO WEAPONS TO KYIV?',[26,51.8],t,s.t0+1.3,{size:80});bottomTag('BELGRADE: EXPORTS HALTED · JUNE 2025',t,s.t0+1.6);});
B('yet last September Russian officials warned publicly','bd4',0.1,(t,l,s)=>{dim(.08);});
B('publicly that european','bd13',0.1,(t,l,s)=>{dim(.08);});
B('manufacturing munitions bound','bd6',0.1,(t,l,s)=>{dim(.08);});
B('were potential military targets.','bk3',0.1,(t,l,s)=>{dim(.08);});
B('To keep the record straight,','bl2',0.1,(t,l,s)=>{dim(.08);});
B('assessment remains preliminary','bl10',0.1,(t,l,s)=>{dim(.08);});
B('and Washington has released no underlying evidence publicly.','bh6',0.1,(t,l,s)=>{dim(.08);});
B('underlying evidence publicly','bh21',0.1,(t,l,s)=>{dim(.08);});
B('Moscow furiously rejected the claim,','bm8',0.1,(t,l,s)=>{dim(.08);});
B('claim with russia\'s','bm9',0.1,(t,l,s)=>{dim(.08);});
B('calling it an absolute lie','bk4',0.1,(t,l,s)=>{dim(.08);});
B('meant to drive','bk9',0.1,(t,l,s)=>{dim(.08);});
B('both countries serbian','bk11',0.1,(t,l,s)=>{dim(.08);});
B('Serbian leaders stress that sabotage, technical failure, and human error','bh7',0.1,(t,l,s)=>{dim(.08);});
B('technical failure and','bh11',0.1,(t,l,s)=>{dim(.08);});
B('all remain under','bh22',0.1,(t,l,s)=>{dim(.08);});
B('while a plant union representative revealed','bj2',0.1,(t,l,s)=>{dim(.08);});
B('hundreds of tonnes of explosives above its permitted limit','bh8',0.1,(t,l,s)=>{dim(.08);});
B('its permitted limit','bh23',0.1,(t,l,s)=>{dim(.08);});
B('the sheer scale','bh20',0.1,(t,l,s)=>{dim(.08);});
B('regardless of what lit the fuse.','ba3',0.1,(t,l,s)=>{dim(.08);});
B('Still, look at what Belgrade did next.','bd10',0.1,(t,l,s)=>{dim(.08);});
B('did next today','bd7',0.1,(t,l,s)=>{dim(.08);});
S('Today, December twenty-first, European Union prosecutors',[12,48.5,4.2,4.5],(t,l,s)=>{rs(t,s.t0,{flag:'flag_rs'});pin9(P9.hag,'THE HAGUE · EUROJUST',t,s.t0+.4,NB,{dy:-56});neon([P9.hag,[12,49],P9.bel],t,s.t0+.8,1.4,NB,{w:5});pin9(P9.bel,'BELGRADE',t,s.t0+1.6,'#ffffff',{dy:56});bottomTag('21 DEC 2026 · INVESTIGATION INTERNATIONALISED',t,s.t0+1.8);});
B('after Serbia agreed to internationalize the investigation,','bh14',0.1,(t,l,s)=>{dim(.08);});
B('investigation alongside offers','bh16',0.1,(t,l,s)=>{dim(.08);});
B('help from britain','bh18',0.1,(t,l,s)=>{dim(.08);});
B('The government at its session adopted','cb1',0.1,(t,l,s)=>{dim(.08);sub2('"The government adopted a conclusion: the investigation','will be internationalised, and international expert help requested."',t,s.t0+0.6);sub2('"Some of that help has already arrived —','and I believe more will arrive in the coming period."',t,s.t0+14.35);});
B('For a government that spent years balancing between Brussels and Moscow,','lv3',0.1,(t,l,s)=>{dim(.08);});
B('between brussels and','lv5',0.1,(t,l,s)=>{dim(.08);});
B('inviting Western prosecutors to investigate a suspected GRU strike','bl8',0.1,(t,l,s)=>{dim(.08);});
B('a suspected gru','bl7',0.1,(t,l,s)=>{dim(.08);});
B('a seismic political','bl6',0.1,(t,l,s)=>{dim(.08);});
B('Before we dive into Ukraine\'s secret blueprint','td1',0.1,(t,l,s)=>{dim(.08);});
B('just shut the','td2',0.1,(t,l,s)=>{dim(.08);});
B('here is the question dividing security analysts today:','bh12',0.1,(t,l,s)=>{dim(.08);});
B('if explosives plants even in non-sanctioning nations','bk8',0.1,(t,l,s)=>{dim(.08);});
B('in non sanctioning','bk7',0.1,(t,l,s)=>{dim(.08);});
B('vulnerable to covert','ba13',0.1,(t,l,s)=>{dim(.08);});
B('can Europe protect its defense supply chains','ka3',0.1,(t,l,s)=>{dim(.08);});
B('chains or is','ka5',0.1,(t,l,s)=>{dim(.08);});
B('outpacing its defenses','ka4',0.1,(t,l,s)=>{dim(.08);});
B('Drop your take in the comments right now,','bd11',0.1,(t,l,s)=>{dim(.08);chip('💬 YOUR TAKE?',0,330,t,s.t0+0.4,C.amber);});
B('and hit subscribe','bl5',0.1,(t,l,s)=>{dim(.08);});
B('verified breakdown the','bl11',0.1,(t,l,s)=>{dim(.08);});
B('escalation hits now','bl9',0.1,(t,l,s)=>{dim(.08);});
S('Now shift east to the Black Sea,',[34,46,6.0,6.3],(t,l,s)=>{ua(t,s.t0,{fa:.35});ru(t,s.t0,{fa:.3});pin9(P9.sim,'CRIMEA',t,s.t0+.4,'#ffffff',{dy:-56});neon(BRIDGE,t,s.t0+.6,.8,YL,{w:6});pin9(P9.ker,'KERCH',t,s.t0+.8,'#ffffff',{dy:56});bottomTag('THE CRIMEAN PENINSULA',t,s.t0+1.2);},{sx:[[0,'whoosh_long',-20]]});
S('where Ukraine\'s drone chief just revealed that isolated strikes on crossings',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_kerch20',t,s,'Crimean Bridge rail arch, 20 Dec 2026 · satellite image shared by OSINT channel "Absolutely Reliable" (provider not named) · claim');});
B('Robert Brovdi','mg1',0.1,(t,l,s)=>{dim(.08);tag('3 · OPERATION GRIFFIN\'S CLAWS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('his call sign','mg3',0.1,(t,l,s)=>{dim(.08);});
B('commander of Ukraine\'s Unmanned Systems Forces','sw2',0.1,(t,l,s)=>{dim(.08);});
B('forces unveiled operation','sw4',0.1,(t,l,s)=>{dim(.08);});
B('griffin\'s claws a','sw5',0.1,(t,l,s)=>{dim(.08);});
B('A vivid example of a single operation','cc1',0.1,(t,l,s)=>{dim(.08);sub2('"One operation shows this clearly —','Operation Griffin\'s Claws, which continues to this day."',t,s.t0+0.3);});
S('Named after the mythical creature',[35.2,45.9,6.4,6.7],(t,l,s)=>{ua(t,s.t0,{fa:.35});ru(t,s.t0,{fa:.3});pin9([33.6,44.9],'① AIR DEFENCE',t,s.t0+.6,RUC,{dy:-56});pin9(P9.dzh,'② POWER GRID',t,s.t0+1.4,YL,{dy:-56});pin9(P9.mel,'③ R-280 HIGHWAY',t,s.t0+2.2,YL,{dy:-56});pin9([36.4,46.4],'④ SEA ROUTES',t,s.t0+3.0,NB,{dy:56});bottomTag('ONE CAMPAIGN · SEVERAL LINES OF ATTACK',t,s.t0+1.0);});
B('combines four synchronized weapons','ac1',0.1,(t,l,s)=>{dim(.08);});
B('designed to make occupied Crimea militarily impossible','sx2',0.1,(t,l,s)=>{dim(.08);});
B('impossible for russia','ac13',0.1,(t,l,s)=>{dim(.08);});
B('Claw one is systematically blinding','aa1',0.1,(t,l,s)=>{dim(.08);chip('CLAW 1 · AIR DEFENCE',0,330,t,s.t0+0.4,C.red);});
B('moscow\'s air defense','aa6',0.1,(t,l,s)=>{dim(.08);});
S('Ukrainian drone units claim four hundred eighty-two strikes',[34.4,45.3,7.0,7.3],(t,l,s)=>{ru(t,s.t0,{fa:.3});pingsIn([33.3,44.4,36.4,45.9],14,t,s.t0+.4,RUC,20,.18);bigLbl('482 STRIKES',[34.4,46.3],t,s.t0+1.0,{size:110});bottomTag('UKRAINIAN CLAIM · NOT INDEPENDENTLY VERIFIED',t,s.t0+1.4);});
B('a figure that cannot be independently verified,','ab1',0.1,(t,l,s)=>{dim(.08);});
B('yet its tactical method is unmistakable.','ac2',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine sends cheap decoys ahead','ac3',0.1,(t,l,s)=>{dim(.08);});
B('to force russian','ac8',0.1,(t,l,s)=>{dim(.08);});
B('reveal their coordinates.','ab2',0.1,(t,l,s)=>{dim(.08);});
B('Attack drone swarms follow immediately behind','aa2',0.1,(t,l,s)=>{dim(.08);});
B('behind to hunt','aa5',0.1,(t,l,s)=>{dim(.08);});
B('and Pantsir launchers.','ab3',0.1,(t,l,s)=>{dim(.08);});
B('Once those blind spots open in the sky,','ac4',0.1,(t,l,s)=>{dim(.08);});
B('sky kyiv launches','ac6',0.1,(t,l,s)=>{dim(.08);});
B('ukrainian made strike','ac5',0.1,(t,l,s)=>{dim(.08);});
B('pairing domestically built FP-five Flamingo','fl5',0.1,(t,l,s)=>{dim(.08);});
B('and Neptune cruise missiles','np1',0.1,(t,l,s)=>{dim(.08);});
B('to hit deeper, higher-value targets','fm1',0.1,(t,l,s)=>{dim(.08);});
B('without waiting on foreign weapons restrictions.','fl4',0.1,(t,l,s)=>{dim(.08);});
B('weapons restrictions claw','fl8',0.1,(t,l,s)=>{dim(.08);});
B('Claw two hits the grid itself.','sw3',0.1,(t,l,s)=>{dim(.08);chip('CLAW 2 · POWER GRID',0,330,t,s.t0+0.4,C.amber);});
S('Under a sub-operation Brovdi calls',[34.3,45.2,7.4,7.8],(t,l,s)=>{ru(t,s.t0,{fa:.3});[[P9.dzh,'DZHANKOI'],[P9.sim,'SIMFEROPOL 330 KV'],[P9.alu,'ALUSHTA'],[P9.sev,'SEVASTOPOL']].forEach((p,i)=>{bm(p[0],t,s.t0+.6+i*.6);pin9(p[0],p[1],t,s.t0+.7+i*.6,YL,{dy:i%2?56:-56});});bottomTag('"CRIMEA SWITCH-OFF" · SUBSTATION STRIKES SINCE JUNE 2026',t,s.t0+1.2);});
B('have systematically targeted electrical substations','sx1',0.1,(t,l,s)=>{dim(.08);});
B('substations across the','sx6',0.1,(t,l,s)=>{dim(.08);});
S('On December twentieth, a peninsula-wide blackout swept occupied Crimea',[34.4,45.2,7.0,7.3],(t,l,s)=>{ru(t,s.t0,{fa:.55,col:'#20242c'});pin9(P9.sim,'NO POWER',t,s.t0+.5,'#ffffff',{dy:-56});pin9(P9.sev,'SEVASTOPOL · BACKUP POWER',t,s.t0+1.0,YL,{dy:56});pin9(P9.ker,'KERCH · TRAMS STOPPED',t,s.t0+1.5,YL,{dy:-56});bottomTag('GOTSANYUK: "FAULT IN THE POWER SYSTEM" · 2ND OUTAGE IN 3 DAYS',t,s.t0+1.2);});
B('confirmed directly by Yuriy Gotsanyuk','ta1',0.1,(t,l,s)=>{dim(.08);});
B('head of crimea\'s','ta4',0.1,(t,l,s)=>{dim(.08);});
B('who imposed emergency power restrictions','tc1',0.1,(t,l,s)=>{dim(.08);});
B('while crews scrambled to stabilize the network.','td3',0.1,(t,l,s)=>{dim(.08);});
B('stabilize the network','td4',0.1,(t,l,s)=>{dim(.08);});
B('Plunging Crimea into darkness','tb1',0.1,(t,l,s)=>{dim(.08);});
B('just about civilian','tb2',0.1,(t,l,s)=>{dim(.08);});
B('unstable power directly strains the electricity-hungry radars,','sx4',0.1,(t,l,s)=>{dim(.08);});
B('the electricity hungry','sx7',0.1,(t,l,s)=>{dim(.08);});
B('command bunkers, and drone launch hubs','aa3',0.1,(t,l,s)=>{dim(.08);});
B('relies on to','aa4',0.1,(t,l,s)=>{dim(.08);});
B('And that connects straight to claw three','hb1',0.1,(t,l,s)=>{dim(.08);chip('CLAW 3 · R-280 HIGHWAY',0,330,t,s.t0+0.4,C.amber);});
B('three the highway','hb5',0.1,(t,l,s)=>{dim(.08);});
B('that most headlines have completely missed.','ha2',0.1,(t,l,s)=>{dim(.08);});
B('missed with traditional','ha3',0.1,(t,l,s)=>{dim(.08);});
S('With traditional transit routes into Crimea increasingly choked off,',[36.6,46.4,6.2,6.5],(t,l,s)=>{ua(t,s.t0,{fa:.35});ru(t,s.t0,{fa:.3});neon(BRIDGE,t,s.t0+.3,.6,GR,{w:6});neon(R280,t,s.t0+.8,2.4,RUC,{w:7});[['ROSTOV',P9.ros],['MARIUPOL',P9.mar],['BERDIANSK',P9.ber],['MELITOPOL',P9.mel]].forEach((p,i)=>pin9(p[1],p[0],t,s.t0+1.0+i*.5,'#ffffff',{dy:i%2?56:-56}));bottomTag('R-280 · THE LAND CORRIDOR TO CRIMEA',t,s.t0+1.6);});
B('land corridor the r two','he5',0.1,(t,l,s)=>{dim(.08);});
B('the R-two-eighty highway running from Rostov','he1',0.1,(t,l,s)=>{dim(.08);});
B('rostov through mariupol','he2',0.1,(t,l,s)=>{dim(.08);});
B('berdiansk and melitopol','he3',0.1,(t,l,s)=>{dim(.08);});
S('According to Russian officials\' own disclosures,',[36.6,46.8,7.0,7.3],(t,l,s)=>{ru(t,s.t0,{fa:.3});neon(R280,t,s.t0+.2,1.0,RUC,{w:7});bigLbl('14,000 VEHICLES / DAY',[36.8,47.9],t,s.t0+1.0,{size:88});bottomTag('MAX DESIGN CAPACITY · BALITSKY (RUSSIAN-INSTALLED)',t,s.t0+1.4);});
B('fourteen thousand slamming straight into','hc6',0.1,(t,l,s)=>{dim(.08);});
B('slamming straight into the road\'s maximum design capacity.','he6',0.1,(t,l,s)=>{dim(.08);});
B('design capacity that','he4',0.1,(t,l,s)=>{dim(.08);});
B('That overcrowded artery has turned into a shooting gallery.','hd3',0.1,(t,l,s)=>{dim(.08);});
B('into a shooting','hd7',0.1,(t,l,s)=>{dim(.08);});
S('Independent conflict monitors documented',[36.6,46.8,7.0,7.3],(t,l,s)=>{ru(t,s.t0,{fa:.3});neon(R280,t,s.t0+.1,.6,RUC,{w:6});for(let i=0;i<10;i++){const u=i/9,a=R280[Math.min(6,Math.floor(u*6))];bm([a[0]+.1*(i%3-1),a[1]+.05*(i%2)],t,s.t0+.6+i*.35);}bottomTag('STRIKES ALONG THE CORRIDOR · MONITORS\' COUNT',t,s.t0+1.2);});
B('while open-source researchers estimate more than three thousand trucks','hb2',0.1,(t,l,s)=>{dim(.08);});
B('three thousand trucks','hb3',0.1,(t,l,s)=>{dim(.08);});
B('have been struck across occupied southern highways since May.','hc3',0.1,(t,l,s)=>{dim(.08);});
B('highways since may','hc12',0.1,(t,l,s)=>{dim(.08);});
S('Meanwhile, claw four targets Russia\'s maritime backup',[35.8,45.6,6.2,6.5],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.3});icon3('flagw_tanker',[36.4,46.3],70,t,s.t0+.5,{});icon3('flagw_cargo_ship',[37.3,45.6],60,t,s.t0+1.1,{});icon3('flagw_tanker',[33.4,44.3],60,t,s.t0+1.7,{});pin9([36.4,46.3],'SEA OF AZOV',t,s.t0+.6,NB,{dy:-56});bottomTag('SHIP-HIT TALLIES · NOT INDEPENDENTLY VERIFIED',t,s.t0+1.4);});
B('though Ukrainian tallies of disabled ships remain unverified independently.','hc4',0.1,(t,l,s)=>{dim(.08);});
B('remain unverified independently','hc11',0.1,(t,l,s)=>{dim(.08);});
B('You can already see the squeeze hitting daily life','fa1',0.1,(t,l,s)=>{dim(.08);tag('4 · THE SQUEEZE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('daily life on','fa4',0.1,(t,l,s)=>{dim(.08);});
S('Even before Sunday\'s blackout struck,',[33.55,44.6,10.0,10.4],(t,l,s)=>{ru(t,s.t0,{fa:.25});pin9(P9.sev,'SEVASTOPOL',t,s.t0+.4,'#ffffff',{dy:-56});bigLbl('40 L PER FILL-UP',[33.55,44.75],t,s.t0+1.0,{size:96});bottomTag('19 DEC 2026 · ATAN & TES STATIONS',t,s.t0+1.4);});
B('capping drivers at forty liters per fill-up.','fb1',0.1,(t,l,s)=>{dim(.08);});
B('Military analysts remain split','fa2',0.1,(t,l,s)=>{dim(.08);});
B('how fast this','fa3',0.1,(t,l,s)=>{dim(.08);});
B('some argue choking Crimea\'s power, roads, and fuel','te2',0.1,(t,l,s)=>{dim(.08);});
B('roads and fuel','te6',0.1,(t,l,s)=>{dim(.08);});
B('that russia\'s grip','te5',0.1,(t,l,s)=>{dim(.08);});
B('while others note Moscow shifted ammunition to dispersed nighttime convoys','fb4',0.1,(t,l,s)=>{dim(.08);});
B('dispersed nighttime convoys','tf4',0.1,(t,l,s)=>{dim(.08);});
B('meaning the real test is whether Ukraine can sustain','hd4',0.1,(t,l,s)=>{dim(.08);});
B('can sustain this','hd2',0.1,(t,l,s)=>{dim(.08);});
B('all winter moscow','hd6',0.1,(t,l,s)=>{dim(.08);});
B('Moscow, meanwhile, is answering with sheer airborne force.','ja1',0.1,(t,l,s)=>{dim(.08);tag('5 · THE DRONE WAR',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('airborne force overnight','ja4',0.1,(t,l,s)=>{dim(.08);});
S('Overnight into December twentieth, Russia launched',[32,49,5.0,5.3],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua'});ru(t,s.t0+.1,{fa:.3});pingsIn([24,45.5,38,51.5],18,t,s.t0+.5,RUC,18,.12);bigLbl('311 DRONES · 125 JET',[31.5,53.2],t,s.t0+1.0,{size:90});bottomTag('NIGHT OF 19–20 DEC · UKRAINIAN AIR FORCE',t,s.t0+1.4);});
S('Twenty-four hours later, overnight into today,',[32,49,5.0,5.3],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua'});ru(t,s.t0+.1,{fa:.3});pingsIn([24,45.5,38,51.5],10,t,s.t0+.5,RUC,18,.12);bigLbl('126 DRONES · 113 JET',[31.5,53.2],t,s.t0+1.0,{size:90});bottomTag('NIGHT OF 20–21 DEC · 101 DOWNED · 10 SITES HIT',t,s.t0+1.4);});
B('and one hundred thirteen of them were faster','jb1',0.1,(t,l,s)=>{dim(.08);});
B('faster harder to','jb2',0.1,(t,l,s)=>{dim(.08);});
B('jet powered variants','jb3',0.1,(t,l,s)=>{dim(.08);});
B('Ukrainian air defenses downed one hundred one,','ia1',0.1,(t,l,s)=>{dim(.08);});
B('yet strikes landed at ten sites.','ja2',0.1,(t,l,s)=>{dim(.08);});
B('Across the past twenty-four hours, Russian bombardments killed six civilians','ib1',0.1,(t,l,s)=>{dim(.08);});
B('russian bombardments killed','ib5',0.1,(t,l,s)=>{dim(.08);});
B('and wounded twenty','ib9',0.1,(t,l,s)=>{dim(.08);});
S('including a morning strike beside a busy sidewalk',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_zap',t,s,'Damage after a Russian strike, Zaporizhzhia, 21 Dec 2026 · photo: DSNS Zaporizhzhia');});
S('Even under that barrage, frontline assessments confirm',[37.7,48.55,9.6,10.0],(t,l,s)=>{ua(t,s.t0,{fa:.3});pin9(P9.kos,'KOSTYANTYNIVKA',t,s.t0+.4,YL,{dy:-56});ping(P9.kos,t,s.t0+.8,YL,50);bottomTag('UKRAINIAN ADVANCES REPORTED IN THE EAST OF THE CITY',t,s.t0+1.2);});
B('Ukrainian tactical advances on the ground','ko1',0.1,(t,l,s)=>{dim(.08);});
B('in eastern kostyantynivka','ko4',0.1,(t,l,s)=>{dim(.08);});
S('Three sharp signals will tell us',[29,47,4.2,4.5],(t,l,s)=>{rs(t,s.t0,{fa:.4});ua(t,s.t0,{fa:.3});ru(t,s.t0,{fa:.25});pin9(P9.bar,'① BARIČ · FORENSICS',t,s.t0+.5,NB,{dy:-56});pin9(P9.sev,'② CRIMEA · WINTER',t,s.t0+1.2,YL,{dy:56});pin9(P9.kyv,'③ JET-DRONE RACE',t,s.t0+1.9,RUC,{dy:-56});bottomTag('WHAT TO WATCH NEXT',t,s.t0+1.4);});
B('First, Belgrade\'s forensic trail','bh15',0.1,(t,l,s)=>{dim(.08);});
B('watch what eurojust','ja5',0.1,(t,l,s)=>{dim(.08);});
B('inside the ruins','hb6',0.1,(t,l,s)=>{dim(.08);});
B('because hard proof linking the GRU','bd12',0.1,(t,l,s)=>{dim(.08);});
B('to a sixteen','bd14',0.1,(t,l,s)=>{dim(.08);});
B('european soil would','bd8',0.1,(t,l,s)=>{dim(.08);});
B('confrontation second crimea\'s','bd9',0.1,(t,l,s)=>{dim(.08);});
B('Second, Crimea\'s winter endurance','ja3',0.1,(t,l,s)=>{dim(.08);});
B('watch whether forty','fl6',0.1,(t,l,s)=>{dim(.08);});
B('caps rolling blackouts','bd15',0.1,(t,l,s)=>{dim(.08);});
B('and R-two-eighty ambushes steadily bleed','hb4',0.1,(t,l,s)=>{dim(.08);});
B('bleed moscow\'s southern','ib8',0.1,(t,l,s)=>{dim(.08);});
B('And third, the jet-drone race','ib6',0.1,(t,l,s)=>{dim(.08);});
B('with nearly ninety','ib4',0.1,(t,l,s)=>{dim(.08);});
B('russian drone wave','ib3',0.1,(t,l,s)=>{dim(.08);});
B('watch how fast Ukraine and Europe scale interceptors','ib2',0.1,(t,l,s)=>{dim(.08);});
B('interceptors before winter','ib7',0.1,(t,l,s)=>{dim(.08);});
B('From the rubble outside Belgrade','bk10',1.54,(t,l,s)=>{dim(.08);});
B('to the darkened grids of Crimea,','tc2',0.1,(t,l,s)=>{dim(.08);});
B('the shadow war and the missile war have officially merged.','fl5',0.1,(t,l,s)=>{dim(.08);});
B('have officially merged','fl3',0.1,(t,l,s)=>{dim(.08);});
B('This story is moving fast.','bd7',0.1,(t,l,s)=>{dim(.08);});
B('Subscribe to Northbound,','hd5',0.1,(t,l,s)=>{dim(.08);});
B('changed and what','hd9',0.1,(t,l,s)=>{dim(.08);});
