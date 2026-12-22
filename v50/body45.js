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
Object.assign(P9,{laz:[32.50,46.08],hen:[34.80,46.17],chn:[34.55,45.99],arm:[33.69,46.10],stl:[34.88,45.89],arb:[35.35,45.30],myk:[32.00,46.97],khe:[32.62,46.64],tmn:[36.72,45.21],kry:[38.98,45.04],zhm:[28.11,49.04],was:[-77.04,38.90],brx:[4.35,50.85],sto:[18.07,59.33],vil:[25.28,54.69],lon:[-0.12,51.5],par:[2.35,48.86],brl:[13.40,52.52],rom:[12.5,41.9],dni:[35.05,48.46],sum:[34.80,50.91],che:[31.29,51.50],kha:[36.23,49.99],don:[37.6,48.6]});
const SPIT=[P9.hen,[34.86,46.05],P9.stl,[35.05,45.62],P9.arb];
// ======================= NB32 =======================

Object.assign(V,{aa1:['foot/v50/aa1.mp4','FP-7 strike on a Russian military target, 22 Dec 2026 · Volodymyr Zelenskyy / Telegram'],aa4:['foot/v50/aa4.mp4','FP-7 strike on a Russian military target, 22 Dec 2026 · Volodymyr Zelenskyy / Telegram'],ta2:['foot/v50/ta2.mp4','Passengers boarding a commuter train, Krasnodar region, 21 Dec 2026 · Supernova+'],fj2:['foot/v50/fj2.mp4','Ukrainian F-16 shooting down a target, 11 Dec 2026 · 107th Fighter Wing, Ukrainian Air Force'],fj4:['foot/v50/fj4.mp4','Ukrainian F-16 shooting down a target, 11 Dec 2026 · 107th Fighter Wing, Ukrainian Air Force'],ax1:['foot/v50/ax1.mp4','FP-7 strike on a Russian military target, 22 Dec 2026 · Volodymyr Zelenskyy / Telegram'],fa1:['foot/v50/fa1.mp4','FP-7 test launch, Feb 2026 (archive) · Fire Point'],fa8:['foot/v50/fa8.mp4','FP-7 test launch, Feb 2026 (archive) · Fire Point'],cp1:['foot/v50/cp1.mp4','US Capitol, Washington, Jan 2019 (archive) · Architect of the Capitol'],ge2:['foot/v50/ge2.mp4','Ukrainian F-16s, Oct 2025 (archive) · UNITED24'],ge9:['foot/v50/ge9.mp4','Ukrainian F-16s, Oct 2025 (archive) · UNITED24'],kw1:['foot/v50/kw1.mp4','Jared Kushner and Emmanuel Macron, Berlin, 19 Nov 2026 · Élysée'],ga9:['foot/v50/ga9.mp4','Ukrainian F-16 pilots, Jan 2026 (archive) · Ukrainian Air Force'],ec3:['foot/v50/ec3.mp4','European Commission, Brussels, 2 Dec 2026 · EC Audiovisual Service'],kv1:['foot/v50/kv1.mp4','Coalition of the Willing leaders, Berlin, 19 Nov 2026 · Élysée'],kv5:['foot/v50/kv5.mp4','Coalition of the Willing leaders, Berlin, 19 Nov 2026 · Élysée'],fa7:['foot/v50/fa7.mp4','FP-7 test launch, Feb 2026 (archive) · Fire Point'],fa4:['foot/v50/fa4.mp4','FP-7 test launch, Feb 2026 (archive) · Fire Point'],fb3:['foot/v50/fb3.mp4','Fire Point missile factory, May 2026 (archive, several missile types) · Fire Point'],fb8:['foot/v50/fb8.mp4','Fire Point missile factory, May 2026 (archive, several missile types) · Fire Point'],ac1:['foot/v50/ac1.mp4','FP-7 launch, video posted 22 Dec 2026 · Denys Shtilerman, Fire Point'],aa2:['foot/v50/aa2.mp4','FP-7 strike on a Russian military target, 22 Dec 2026 · Volodymyr Zelenskyy / Telegram'],aa3:['foot/v50/aa3.mp4','FP-7 strike on a Russian military target, 22 Dec 2026 · Volodymyr Zelenskyy / Telegram'],fl3:['foot/v50/fl3.mp4','Fire Point missile launches, May 2026 (archive, several missile types) · Fire Point'],ax2:['foot/v50/ax2.mp4','FP-7 strike on a Russian military target, 22 Dec 2026 · Volodymyr Zelenskyy / Telegram'],fl7:['foot/v50/fl7.mp4','Fire Point missile launches, May 2026 (archive, several missile types) · Fire Point'],ax3:['foot/v50/ax3.mp4','FP-7 strike on a Russian military target, 22 Dec 2026 · Volodymyr Zelenskyy / Telegram'],ax4:['foot/v50/ax4.mp4','FP-7 strike on a Russian military target, 22 Dec 2026 · Volodymyr Zelenskyy / Telegram'],fb4:['foot/v50/fb4.mp4','Fire Point missile factory, May 2026 (archive, several missile types) · Fire Point'],cb1:['foot/v50/cb1.mp4','FP-7 launch, video posted 22 Dec 2026 · Denys Shtilerman, Fire Point'],kr4:['foot/v50/kr4.mp4','The Kremlin, Moscow, 31 Dec 2025 (archive) · kremlin.ru'],kr10:['foot/v50/kr10.mp4','The Kremlin, Moscow, 31 Dec 2025 (archive) · kremlin.ru'],fb7:['foot/v50/fb7.mp4','Fire Point missile factory, May 2026 (archive, several missile types) · Fire Point'],fb11:['foot/v50/fb11.mp4','Fire Point missile factory, May 2026 (archive, several missile types) · Fire Point'],fa6:['foot/v50/fa6.mp4','FP-7 test launch, Feb 2026 (archive) · Fire Point'],sc3:['foot/v50/sc3.mp4','Interceptor drones hitting Shaheds, 15 Dec 2026 · 412th Nemesis unit'],sc1:['foot/v50/sc1.mp4','Interceptor drones hitting Shaheds, 15 Dec 2026 · 412th Nemesis unit'],ba3:['foot/v50/ba3.mp4','Cruise missile camera near the Crimean Bridge, posted 20 Dec 2026 · Exilenova+ · as claimed'],ba2:['foot/v50/ba2.mp4','Cruise missile camera near the Crimean Bridge, posted 20 Dec 2026 · Exilenova+ · as claimed'],ac3:['foot/v50/ac3.mp4','FP-7 launch, video posted 22 Dec 2026 · Denys Shtilerman, Fire Point'],ac2:['foot/v50/ac2.mp4','FP-7 launch, video posted 22 Dec 2026 · Denys Shtilerman, Fire Point'],fb1:['foot/v50/fb1.mp4','Fire Point missile factory, May 2026 (archive, several missile types) · Fire Point'],fb6:['foot/v50/fb6.mp4','Fire Point missile factory, May 2026 (archive, several missile types) · Fire Point'],fb2:['foot/v50/fb2.mp4','Fire Point missile factory, May 2026 (archive, several missile types) · Fire Point'],at3:['foot/v50/at3.mp4','HIMARS / ATACMS exercise, Australia, Jul 2023 (archive) · Defence Australia'],at6:['foot/v50/at6.mp4','HIMARS / ATACMS exercise, Australia, Jul 2023 (archive) · Defence Australia'],fb5:['foot/v50/fb5.mp4','Fire Point missile factory, May 2026 (archive, several missile types) · Fire Point'],fb9:['foot/v50/fb9.mp4','Fire Point missile factory, May 2026 (archive, several missile types) · Fire Point'],fl5:['foot/v50/fl5.mp4','Fire Point missile launches, May 2026 (archive, several missile types) · Fire Point'],fl1:['foot/v50/fl1.mp4','Fire Point missile launches, May 2026 (archive, several missile types) · Fire Point'],td7:['foot/v50/td7.mp4','Taman station, 21 Dec 2026 · ChP Sevastopol'],sg2:['foot/v50/sg2.mp4','Passengers changing trains, Crimea, 21 Dec 2026 · ChP Crimea · location as claimed'],se1:['foot/v50/se1.mp4','Ukrainian drone strikes on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],se6:['foot/v50/se6.mp4','Ukrainian drone strikes on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],se2:['foot/v50/se2.mp4','Ukrainian drone strikes on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],se4:['foot/v50/se4.mp4','Ukrainian drone strikes on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],se3:['foot/v50/se3.mp4','Ukrainian drone strikes on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],ba5:['foot/v50/ba5.mp4','Cruise missile camera near the Crimean Bridge, posted 20 Dec 2026 · Exilenova+ · as claimed'],ba6:['foot/v50/ba6.mp4','Cruise missile camera near the Crimean Bridge, posted 20 Dec 2026 · Exilenova+ · as claimed'],td1:['foot/v50/td1.mp4','Taman station, 21 Dec 2026 · ChP Sevastopol'],tb1:['foot/v50/tb1.mp4','Crowd at Taman station, 21 Dec 2026 · resident video (Instagram)'],tb4:['foot/v50/tb4.mp4','Crowd at Taman station, 21 Dec 2026 · resident video (Instagram)'],ta3:['foot/v50/ta3.mp4','Passengers boarding a commuter train, Krasnodar region, 21 Dec 2026 · Supernova+'],ta5:['foot/v50/ta5.mp4','Passengers boarding a commuter train, Krasnodar region, 21 Dec 2026 · Supernova+'],ca1:['foot/v50/ca1.mp4','Crowd waiting for trains to Crimea, Taman station, 21 Dec 2026 · ChP Crimea'],tb5:['foot/v50/tb5.mp4','Crowd at Taman station, 21 Dec 2026 · resident video (Instagram)'],fa3:['foot/v50/fa3.mp4','FP-7 test launch, Feb 2026 (archive) · Fire Point'],fa5:['foot/v50/fa5.mp4','FP-7 test launch, Feb 2026 (archive) · Fire Point'],ba4:['foot/v50/ba4.mp4','Cruise missile camera near the Crimean Bridge, posted 20 Dec 2026 · Exilenova+ · as claimed'],ba1:['foot/v50/ba1.mp4','Cruise missile camera near the Crimean Bridge, posted 20 Dec 2026 · Exilenova+ · as claimed'],sa1:['foot/v50/sa1.mp4','Night drone shoot-downs, 21 Dec 2026 · Air Command East, Ukrainian Air Force'],sa3:['foot/v50/sa3.mp4','Night drone shoot-downs, 21 Dec 2026 · Air Command East, Ukrainian Air Force'],zd1:['foot/v50/zd1.mp4','Smoke over Zaporizhzhia, 22 Dec 2026 · Tryokha Zaporizhzhia'],zd2:['foot/v50/zd2.mp4','Smoke over Zaporizhzhia, 22 Dec 2026 · Tryokha Zaporizhzhia'],zc1:['foot/v50/zc1.mp4','Fire after a strike, Zaporizhzhia, 22 Dec 2026 · Tryokha Zaporizhzhia'],zc2:['foot/v50/zc2.mp4','Fire after a strike, Zaporizhzhia, 22 Dec 2026 · Tryokha Zaporizhzhia'],zb1:['foot/v50/zb1.mp4','Damaged homes, Zaporizhzhia, 21 Dec 2026 · EtoZP'],sa2:['foot/v50/sa2.mp4','Night drone shoot-downs, 21 Dec 2026 · Air Command East, Ukrainian Air Force'],zk5:['foot/v50/zk5.mp4','Rescuers at the scene, Zhmerynka, 21 Dec 2026 · State Emergency Service (DSNS)'],za1:['foot/v50/za1.mp4','Damaged university building, Zaporizhzhia, 21 Dec 2026 · ZNU via zp.like'],za9:['foot/v50/za9.mp4','Damaged university building, Zaporizhzhia, 21 Dec 2026 · ZNU via zp.like'],zh2:['foot/v50/zh2.mp4','Rescuers at the scene, Zhmerynka, 21 Dec 2026 · State Emergency Service (DSNS)'],zh4:['foot/v50/zh4.mp4','Rescuers at the scene, Zhmerynka, 21 Dec 2026 · State Emergency Service (DSNS)'],zi1:['foot/v50/zi1.mp4','Rescuers at the scene, Zhmerynka, 21 Dec 2026 · State Emergency Service (DSNS)'],zi2:['foot/v50/zi2.mp4','Rescuers at the scene, Zhmerynka, 21 Dec 2026 · State Emergency Service (DSNS)'],sc4:['foot/v50/sc4.mp4','Interceptor drones hitting Shaheds, 15 Dec 2026 · 412th Nemesis unit'],sd7:['foot/v50/sd7.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine'],sd2:['foot/v50/sd2.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine'],pq1:['foot/v50/pq1.mp4','Patriot live-fire exercise, Texas, Nov 2023 (archive) · DVIDS'],pq4:['foot/v50/pq4.mp4','Patriot live-fire exercise, Texas, Nov 2023 (archive) · DVIDS'],pt3:['foot/v50/pt3.mp4','Patriot live-fire exercise, Palau, Aug 2025 (archive) · DVIDS'],pt5:['foot/v50/pt5.mp4','Patriot live-fire exercise, Palau, Aug 2025 (archive) · DVIDS'],gd3:['foot/v50/gd3.mp4','Ukrainian F-16, Mar 2025 (archive) · Ukrainian Air Force'],gd4:['foot/v50/gd4.mp4','Ukrainian F-16, Mar 2025 (archive) · Ukrainian Air Force'],gd2:['foot/v50/gd2.mp4','Ukrainian F-16, Mar 2025 (archive) · Ukrainian Air Force'],fj1:['foot/v50/fj1.mp4','Ukrainian F-16 shooting down a target, 11 Dec 2026 · 107th Fighter Wing, Ukrainian Air Force'],fj3:['foot/v50/fj3.mp4','Ukrainian F-16 shooting down a target, 11 Dec 2026 · 107th Fighter Wing, Ukrainian Air Force'],fj6:['foot/v50/fj6.mp4','Ukrainian F-16 shooting down a target, 11 Dec 2026 · 107th Fighter Wing, Ukrainian Air Force'],fj5:['foot/v50/fj5.mp4','Ukrainian F-16 shooting down a target, 11 Dec 2026 · 107th Fighter Wing, Ukrainian Air Force'],ga1:['foot/v50/ga1.mp4','Ukrainian F-16 pilots, Jan 2026 (archive) · Ukrainian Air Force'],ga8:['foot/v50/ga8.mp4','Ukrainian F-16 pilots, Jan 2026 (archive) · Ukrainian Air Force'],ga2:['foot/v50/ga2.mp4','Ukrainian F-16 pilots, Jan 2026 (archive) · Ukrainian Air Force'],cq1:['foot/v50/cq1.mp4','US Capitol, Washington, Jan 2025 (archive) · DVIDS'],cq3:['foot/v50/cq3.mp4','US Capitol, Washington, Jan 2025 (archive) · DVIDS'],cp2:['foot/v50/cp2.mp4','US Capitol, Washington, Jan 2019 (archive) · Architect of the Capitol'],cp3:['foot/v50/cp3.mp4','US Capitol, Washington, Jan 2019 (archive) · Architect of the Capitol'],he1:['foot/v50/he1.mp4','Pete Hegseth, 16 Dec 2026 · US Department of Defense'],rb2:['foot/v50/rb2.mp4','Marco Rubio, 2 Dec 2026 · US State Department'],rb3:['foot/v50/rb3.mp4','Marco Rubio, 2 Dec 2026 · US State Department'],gc1:['foot/v50/gc1.mp4','Ukrainian F-16s, Aug 2024 (archive) · UNITED24'],gc3:['foot/v50/gc3.mp4','Ukrainian F-16s, Aug 2024 (archive) · UNITED24'],fm11:['foot/v50/fm11.mp4','US F-16 maintenance, Aviano, Nov 2022 (archive, illustrative) · AFN Aviano'],gb1:['foot/v50/gb1.mp4','Ukrainian F-16, Jun 2025 (archive) · Ukrainian Air Force Command'],cp4:['foot/v50/cp4.mp4','US Capitol, Washington, Jan 2019 (archive) · Architect of the Capitol'],fm6:['foot/v50/fm6.mp4','US F-16 maintenance, Aviano, Nov 2022 (archive, illustrative) · AFN Aviano'],ge4:['foot/v50/ge4.mp4','Ukrainian F-16s, Oct 2025 (archive) · UNITED24'],fh5:['foot/v50/fh5.mp4','F-16s and Ukrainian pilots in Denmark, Apr 2024 (archive) · NATO'],pq3:['foot/v50/pq3.mp4','Patriot live-fire exercise, Texas, Nov 2023 (archive) · DVIDS'],ed3:['foot/v50/ed3.mp4','European Commission, Brussels, Oct 2026 · EC Audiovisual Service'],kv3:['foot/v50/kv3.mp4','Coalition of the Willing leaders, Berlin, 19 Nov 2026 · Élysée'],kv2:['foot/v50/kv2.mp4','Coalition of the Willing leaders, Berlin, 19 Nov 2026 · Élysée'],cq2:['foot/v50/cq2.mp4','US Capitol, Washington, Jan 2025 (archive) · DVIDS'],ku1:['foot/v50/ku1.mp4','Jared Kushner and Emmanuel Macron, Berlin, 19 Nov 2026 · Élysée'],ku3:['foot/v50/ku3.mp4','Jared Kushner and Emmanuel Macron, Berlin, 19 Nov 2026 · Élysée'],ku4:['foot/v50/ku4.mp4','Jared Kushner and Emmanuel Macron, Berlin, 19 Nov 2026 · Élysée'],ku5:['foot/v50/ku5.mp4','Jared Kushner and Emmanuel Macron, Berlin, 19 Nov 2026 · Élysée'],ku6:['foot/v50/ku6.mp4','Jared Kushner and Emmanuel Macron, Berlin, 19 Nov 2026 · Élysée'],ku2:['foot/v50/ku2.mp4','Jared Kushner and Emmanuel Macron, Berlin, 19 Nov 2026 · Élysée'],kv4:['foot/v50/kv4.mp4','Coalition of the Willing leaders, Berlin, 19 Nov 2026 · Élysée'],ec1:['foot/v50/ec1.mp4','European Commission, Brussels, 2 Dec 2026 · EC Audiovisual Service'],ec4:['foot/v50/ec4.mp4','European Commission, Brussels, 2 Dec 2026 · EC Audiovisual Service'],ed2:['foot/v50/ed2.mp4','European Commission, Brussels, Oct 2026 · EC Audiovisual Service'],ed4:['foot/v50/ed4.mp4','European Commission, Brussels, Oct 2026 · EC Audiovisual Service'],ed1:['foot/v50/ed1.mp4','European Commission, Brussels, Oct 2026 · EC Audiovisual Service'],kr3:['foot/v50/kr3.mp4','The Kremlin, Moscow, 31 Dec 2025 (archive) · kremlin.ru'],kr7:['foot/v50/kr7.mp4','The Kremlin, Moscow, 31 Dec 2025 (archive) · kremlin.ru'],kr9:['foot/v50/kr9.mp4','The Kremlin, Moscow, 31 Dec 2025 (archive) · kremlin.ru'],kr8:['foot/v50/kr8.mp4','The Kremlin, Moscow, 31 Dec 2025 (archive) · kremlin.ru'],ec2:['foot/v50/ec2.mp4','European Commission, Brussels, 2 Dec 2026 · EC Audiovisual Service'],kr6:['foot/v50/kr6.mp4','The Kremlin, Moscow, 31 Dec 2025 (archive) · kremlin.ru'],kr1:['foot/v50/kr1.mp4','The Kremlin, Moscow, 31 Dec 2025 (archive) · kremlin.ru'],kr2:['foot/v50/kr2.mp4','The Kremlin, Moscow, 31 Dec 2025 (archive) · kremlin.ru'],kr5:['foot/v50/kr5.mp4','The Kremlin, Moscow, 31 Dec 2025 (archive) · kremlin.ru'],pu1:['foot/v50/pu1.mp4','Vladimir Putin, New Year address, 31 Dec 2025 (archive) · kremlin.ru'],pu2:['foot/v50/pu2.mp4','Vladimir Putin, New Year address, 31 Dec 2025 (archive) · kremlin.ru'],tf1:['foot/v50/tf1.mp4','Traffic in a blacked-out Ternopil, 21 Dec 2026 · resident video (Instagram)'],pt2:['foot/v50/pt2.mp4','Patriot live-fire exercise, Palau, Aug 2025 (archive) · DVIDS'],pt4:['foot/v50/pt4.mp4','Patriot live-fire exercise, Palau, Aug 2025 (archive) · DVIDS'],ga10:['foot/v50/ga10.mp4','Ukrainian F-16 pilots, Jan 2026 (archive) · Ukrainian Air Force'],pq5:['foot/v50/pq5.mp4','Patriot live-fire exercise, Texas, Nov 2023 (archive) · DVIDS'],pq6:['foot/v50/pq6.mp4','Patriot live-fire exercise, Texas, Nov 2023 (archive) · DVIDS'],fa2:['foot/v50/fa2.mp4','FP-7 test launch, Feb 2026 (archive) · Fire Point'],ab3:['foot/v50/ab3.mp4','First FP-7 combat launch, 1 Oct 2026 · Volodymyr Zelenskyy / Telegram'],zk2:['foot/v50/zk2.mp4','Rescuers at the scene, Zhmerynka, 21 Dec 2026 · State Emergency Service (DSNS)'],pt1:['foot/v50/pt1.mp4','Patriot live-fire exercise, Palau, Aug 2025 (archive) · DVIDS'],fb10:['foot/v50/fb10.mp4','Fire Point missile factory, May 2026 (archive, several missile types) · Fire Point'],ac5:['foot/v50/ac5.mp4','FP-7 launch, video posted 22 Dec 2026 · Denys Shtilerman, Fire Point'],fl4:['foot/v50/fl4.mp4','Fire Point missile launches, May 2026 (archive, several missile types) · Fire Point'],pt6:['foot/v50/pt6.mp4','Patriot live-fire exercise, Palau, Aug 2025 (archive) · DVIDS'],ac4:['foot/v50/ac4.mp4','FP-7 launch, video posted 22 Dec 2026 · Denys Shtilerman, Fire Point'],fl2:['foot/v50/fl2.mp4','Fire Point missile launches, May 2026 (archive, several missile types) · Fire Point'],fl6:['foot/v50/fl6.mp4','Fire Point missile launches, May 2026 (archive, several missile types) · Fire Point'],ab2:['foot/v50/ab2.mp4','First FP-7 combat launch, 1 Oct 2026 · Volodymyr Zelenskyy / Telegram'],ab1:['foot/v50/ab1.mp4','First FP-7 combat launch, 1 Oct 2026 · Volodymyr Zelenskyy / Telegram'],pq2:['foot/v50/pq2.mp4','Patriot live-fire exercise, Texas, Nov 2023 (archive) · DVIDS'],se8:['foot/v50/se8.mp4','Ukrainian drone strikes on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],se7:['foot/v50/se7.mp4','Ukrainian drone strikes on southern highways, Dec 2026 · Unmanned Systems Forces · locations mixed'],he2:['foot/v50/he2.mp4','Pete Hegseth, 16 Dec 2026 · US Department of Defense'],fm8:['foot/v50/fm8.mp4','US F-16 maintenance, Aviano, Nov 2022 (archive, illustrative) · AFN Aviano'],he3:['foot/v50/he3.mp4','Pete Hegseth, 16 Dec 2026 · US Department of Defense'],rb1:['foot/v50/rb1.mp4','Marco Rubio, 2 Dec 2026 · US State Department'],rb4:['foot/v50/rb4.mp4','Marco Rubio, 2 Dec 2026 · US State Department'],sd8:['foot/v50/sd8.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine'],sd4:['foot/v50/sd4.mp4','Sting interceptor drone crew, 7 Dec 2026 · National Guard of Ukraine'],fm10:['foot/v50/fm10.mp4','US F-16 maintenance, Aviano, Nov 2022 (archive, illustrative) · AFN Aviano'],fm1:['foot/v50/fm1.mp4','US F-16 maintenance, Aviano, Nov 2022 (archive, illustrative) · AFN Aviano'],fm2:['foot/v50/fm2.mp4','US F-16 maintenance, Aviano, Nov 2022 (archive, illustrative) · AFN Aviano']});
B('Three breaking shocks just locked together','aa1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('in the last','aa4',0.1,(t,l,s)=>{dim(.08);});
B('and they are not three separate news stories.','ta2',0.1,(t,l,s)=>{dim(.08);});
B('They are three pieces of the exact same high-stakes race.','fj2',0.1,(t,l,s)=>{dim(.08);});
B('high stakes race','fj4',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine just confirmed the first combat hit','ax1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('FIRST CONFIRMED HIT ON VIDEO · FIRST USE WAS 1 OCT 2026',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('of its own homegrown ballistic missile.','fa1',0.1,(t,l,s)=>{dim(.08);});
B('at the exact','fa8',0.1,(t,l,s)=>{dim(.08);});
B('more than sixty American lawmakers pushed Washington','cp1',0.1,(t,l,s)=>{dim(.08);});
B('to rush one hundred','ge2',0.1,(t,l,s)=>{dim(.08);});
B('f-16 fighter jets','ge9',0.1,(t,l,s)=>{dim(.08);});
B('just as explosive reports from Politico','kw1',0.1,(t,l,s)=>{dim(.08);});
B('wall street journal','ga9',0.1,(t,l,s)=>{dim(.08);});
B('ultimatum to European capitals','ec3',0.1,(t,l,s)=>{dim(.08);});
B('that could rewrite the entire security map','kv1',0.1,(t,l,s)=>{dim(.08);});
B('map of the','kv5',0.1,(t,l,s)=>{dim(.08);});
B('Stay with this breakdown,','fa7',0.1,(t,l,s)=>{dim(.08);});
B('washington just handed','fa4',0.1,(t,l,s)=>{dim(.08);});
B('closed doors explains why Kyiv is racing','fb3',0.1,(t,l,s)=>{dim(.08);});
B('kyiv is racing','fb8',0.1,(t,l,s)=>{dim(.08);});
B('that need nobody\'s permission.','ac1',0.1,(t,l,s)=>{dim(.08);});
B('Start with the verified hardware shock','aa2',0.1,(t,l,s)=>{dim(.08);tag('1 · THE MISSILE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('the math on','aa3',0.1,(t,l,s)=>{dim(.08);});
B('President Volodymyr Zelenskyy released footage','fl3',0.1,(t,l,s)=>{dim(.08);});
B('confirming that ukraine\'s','ax2',0.1,(t,l,s)=>{dim(.08);});
B('built fp-7 ballistic','fl7',0.1,(t,l,s)=>{dim(.08);});
B('just scored its first one hundred percent','ax3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('ZELENSKYY: "FIRST 100% EFFECTIVE STRIKE"',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('percent effective combat','ax4',0.1,(t,l,s)=>{dim(.08);});
B('against a russian','fb4',0.1,(t,l,s)=>{dim(.08);});
B('Missile launch sound.','cb1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('ORIGINAL SOUND',W/2,H-150,YL,A(t,s.t0+.5,.3));});
S('Kyiv kept the exact strike location classified for operational security,',[32.9,46.4,7.6,8.0],(t,l,s)=>{ua(t,s.t0,{fa:.3});ping(P9.laz,t,s.t0+.5,RUC,70);pin9(P9.laz,'LAZURNE – PRYMORSKE · ANALYSTS\' LOCATION',t,s.t0+.6,RUC,{dy:56});pin9(P9.khe,'KHERSON',t,s.t0+1.0,'#ffffff',{dy:-50});ruler(P9.laz,[32.35,46.52],'~50 KM TO THE FRONT',t,s.t0+1.5,YL);bottomTag('OCCUPIED KHERSON REGION · OSINT (CYBERBOROSHNO), NOT CONFIRMED BY KYIV',t,s.t0+1.2);});
S('yet the technical profile released',[30,50,4,4],(t,l,s)=>{bg(1);still('img_osint',t,s,'Strike video matched to the coast by analysts, 22 Dec 2026 · CyberBoroshno (OSINT)');});
B('tells you why Moscow is paying close attention.','kr4',0.1,(t,l,s)=>{dim(.08);});
B('close attention the','kr10',0.1,(t,l,s)=>{dim(.08);});
S('carries a one hundred fifty kilogram warhead',[33.4,46.3,6.0,6.3],(t,l,s)=>{ua(t,s.t0,{fa:.3});ru(t,s.t0,{fa:.25});pin9(P9.myk,'EXAMPLE LAUNCH POINT',t,s.t0+.2,'#ffffff',{dy:-56});ringKm(P9.myk,200,t,s.t0+.5,YL,{dash:[14,10]});bigLbl('200 KM',[40.2,47.6],t,s.t0+1.0,{size:90});pin9(P9.sim,'CRIMEA',t,s.t0+1.2,RUC,{dy:56});bottomTag('ILLUSTRATION · RANGE AND 150 KG WARHEAD ARE THE MAKER\'S FIGURES',t,s.t0+1.2);});
B('it dives onto its target','fb7',0.1,(t,l,s)=>{dim(.08);chip('MAKER\'S CLAIM: ~1,500 M/S TOP SPEED',0,330,t,s.t0+0.4,C.amber);});
B('five hundred meters','fb11',0.1,(t,l,s)=>{dim(.08);});
B('more than four times the speed of sound.','fa6',0.1,(t,l,s)=>{dim(.08);});
B('Unlike slow propeller drones','sc3',0.1,(t,l,s)=>{dim(.08);});
B('or subsonic cruise','sc1',0.1,(t,l,s)=>{dim(.08);});
B('that Russian radar crews have spent years','ba3',0.1,(t,l,s)=>{dim(.08);});
B('learning to track','ba2',0.1,(t,l,s)=>{dim(.08);});
B('ballistic trajectory compresses reaction time','ac3',0.1,(t,l,s)=>{dim(.08);});
B('time down to','ac2',0.1,(t,l,s)=>{dim(.08);});
B('And here is the detail that matters even more','fb1',0.1,(t,l,s)=>{dim(.08);});
B('than raw speed','fb6',0.1,(t,l,s)=>{dim(.08);});
B('point\'s co founder','fb2',0.1,(t,l,s)=>{dim(.08);});
B('costs at least half as much as','at3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('MAKER: ABOUT HALF THE PRICE OF A US ATACMS',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('comparable western ballistic','at6',0.1,(t,l,s)=>{dim(.08);});
B('and was engineered from day one for mass production.','fb5',0.1,(t,l,s)=>{dim(.08);chip('MASS PRODUCTION HAD NOT STARTED (EARLY DEC)',0,330,t,s.t0+0.4,C.amber);});
B('mass production for','fb9',0.1,(t,l,s)=>{dim(.08);});
S('that removes two crippling constraints at once',[-15,48,3.2,3.4],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua'});pin9(P9.was,'WASHINGTON',t,s.t0+.3,NB,{dy:-56});neon([P9.was,[-30,55],P9.brx,P9.kyv],t,s.t0+.6,1.6,NB,{w:5,dash:[14,9]});bigLbl('NO PERMISSION NEEDED',[-25,20],t,s.t0+2.4,{size:88});bottomTag('WESTERN MISSILES COME WITH SUPPLY LIMITS AND RULES',t,s.t0+1.2);});
B('and foreign restrictions on where missiles can fly.','fl5',0.1,(t,l,s)=>{dim(.08);});
B('where missiles can','fl1',0.1,(t,l,s)=>{dim(.08);});
S('Hours before that footage dropped,',[34.3,46.0,7.0,7.4],(t,l,s)=>{ua(t,s.t0,{fa:.3});ru(t,s.t0,{fa:.3});pin9(P9.laz,'FP-7 STRIKE',t,s.t0+.3,GR,{dy:-50});ping(P9.hen,t,s.t0+1.0,RUC,70);pin9(P9.hen,'HENICHESK',t,s.t0+1.1,RUC,{dy:-56});pin9(P9.sim,'CRIMEA',t,s.t0+1.4,'#ffffff',{dy:56});bottomTag('NIGHT OF 21–22 DEC 2026',t,s.t0+1.2);},{sx:[[0,'whoosh_long',-20]]});
S('Overnight from December twenty-first into December twenty-second,',[34.85,46.1,10.4,10.8],(t,l,s)=>{ping(P9.hen,t,s.t0+.3,RUC,80);pin9(P9.hen,'HENICHESK BRIDGE',t,s.t0+.4,RUC,{dy:-60});bm(P9.hen,t,s.t0+2.2);neon(SPIT.slice(0,3),t,s.t0+1.0,1.2,YL,{w:7});pin9(P9.stl,'ARABAT SPIT',t,s.t0+1.8,YL,{dy:56});bigLbl('10+ DRONES',[34.45,46.28],t,s.t0+2.4,{size:88});bottomTag('REPORTED BY RUSSIAN-INSTALLED GOVERNOR SALDO',t,s.t0+1.4);});
B('to the arabat spit in','td7',0.1,(t,l,s)=>{dim(.08);});
B('occupied kherson vladimir','sg2',0.1,(t,l,s)=>{dim(.08);});
S('Vladimir Saldo, the Russian-installed governor',[30,50,4,4],(t,l,s)=>{bg(1);still('img_heni',t,s,'Henichesk bridge and temporary crossings, 21 Jun 2026 (archive, before this attack) · Vantor');tag('2 · THE BACKUP BRIDGE',t,s.t0,C.amber);});
B('announcing that vehicle traffic over the crossing','se1',0.1,(t,l,s)=>{dim(.08);chip('EXTENT OF DAMAGE NOT CONFIRMED',0,330,t,s.t0+0.4,C.amber);});
B('crossing had been','se6',0.1,(t,l,s)=>{dim(.08);});
B('onto a temporary','se2',0.1,(t,l,s)=>{dim(.08);});
B('That crossing isn\'t just another local bridge.','se4',0.1,(t,l,s)=>{dim(.08);});
B('local bridge it','se3',0.1,(t,l,s)=>{dim(.08);});
S('It serves as Russia\'s backup land corridor into Crimea,',[34.7,45.75,8.4,8.8],(t,l,s)=>{ru(t,s.t0,{fa:.25});neon([[34.6,46.35],P9.chn,P9.dzh],t,s.t0+.3,1.0,RUC,{w:6,dash:[12,9]});pin9(P9.chn,'CHONHAR · MAIN ROAD',t,s.t0+.8,RUC,{dy:-56});neon(SPIT,t,s.t0+1.4,1.6,YL,{w:8});pin9(P9.stl,'BACKUP ROUTE',t,s.t0+2.4,YL,{dy:56});pin9(P9.dzh,'DZHANKOI',t,s.t0+1.2,'#ffffff',{dy:56});bottomTag('TWO ROADS INTO CRIMEA FROM THE NORTH',t,s.t0+1.0);});
B('whenever primary arteries come under fire.','ba5',0.1,(t,l,s)=>{dim(.08);});
B('come under fire','ba6',0.1,(t,l,s)=>{dim(.08);});
B('Meanwhile, footage from the evening','td1',0.1,(t,l,s)=>{dim(.08);});
B('hundreds of Crimea-bound travelers stranded','tb1',0.1,(t,l,s)=>{dim(.08);});
B('railway stations across','tb4',0.1,(t,l,s)=>{dim(.08);});
B('underscoring how brittle','ta3',0.1,(t,l,s)=>{dim(.08);});
B('transport web into','ta5',0.1,(t,l,s)=>{dim(.08);});
B('People are just trying to leave','ca1',0.1,(t,l,s)=>{dim(.08);if(t<s.t0+7.6)sub2('"People are just trying to leave for Kerch."','',t,s.t0+3.8);if(t<s.t0+99)sub2('"The commuter train is about to arrive."','',t,s.t0+7.8);});
B('Now pause right here','tb5',0.1,(t,l,s)=>{dim(.08);});
B('is already firing homegrown Mach four','fa3',0.1,(t,l,s)=>{dim(.08);});
B('mach four ballistic','fa5',0.1,(t,l,s)=>{dim(.08);});
B('it is tempting to assume','ba4',0.1,(t,l,s)=>{dim(.08);});
B('holds the upper','ba1',0.1,(t,l,s)=>{dim(.08);});
S('Look up at the winter sky over Ukraine this morning,',[32.5,48.8,5.2,5.5],(t,l,s)=>{ua(t,s.t0,{fa:.35});ru(t,s.t0,{fa:.3});pingsIn([25,47,37,51],14,t,s.t0+.4,RUC,18,.14);bigLbl('154 DRONES',[31.5,49.6],t,s.t0+1.0,{size:120});bottomTag('NIGHT OF 21–22 DEC 2026 · UKRAINIAN AIR FORCE · INCLUDES DECOYS',t,s.t0+1.3);},{sx:[[0,'whoosh_long',-20]]});
B('Overnight, Russian forces unleashed','sa1',0.1,(t,l,s)=>{dim(.08);tag('3 · THE SKY OVER UKRAINE',t,s.t0,C.amber);});
B('fifty four attack','sa3',0.1,(t,l,s)=>{dim(.08);});
B('six missile strikes hammering Zaporizhzhia.','zd1',0.1,(t,l,s)=>{dim(.08);});
B('hammering zaporizhzhia what','zd2',0.1,(t,l,s)=>{dim(.08);});
B('What makes that wave far deadlier','zc1',0.1,(t,l,s)=>{dim(.08);});
B('than earlier winter','zc2',0.1,(t,l,s)=>{dim(.08);});
B('what was flying','zb1',0.1,(t,l,s)=>{dim(.08);});
S('one hundred twelve of those drones were faster,',[32.5,48.8,5.4,5.7],(t,l,s)=>{ua(t,s.t0,{fa:.35});pingsIn([25,47,37,51],18,t,s.t0+.2,RUC,16,.1);bigLbl('112 JET-POWERED',[31.5,49.9],t,s.t0+.5,{size:110});if(t>s.t0+2.6)bigLbl('OUT OF 154',[31.5,48.2],t,s.t0+2.6,{size:80});bottomTag('UKRAINIAN AIR FORCE · 22 DEC 2026',t,s.t0+1.0);});
B('Ukrainian air defenses still brought down','sa2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('SHOT DOWN OR JAMMED: 114 · HITS AT 19 SITES',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('hundred fourteen incoming','zk5',0.1,(t,l,s)=>{dim(.08);});
B('yet nineteen locations took direct hits.','za1',0.1,(t,l,s)=>{dim(.08);});
B('direct hits over','za9',0.1,(t,l,s)=>{dim(.08);});
B('Over the past twenty-four hours alone,','zh2',0.1,(t,l,s)=>{dim(.08);});
B('alone russian bombardments','zh4',0.1,(t,l,s)=>{dim(.08);});
B('killed seven civilians,','zi1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('ZHMERYNKA · A TEENAGE BOY WAS KILLED',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('wounded seventy one','zi2',0.1,(t,l,s)=>{dim(.08);});
S('and knocked out electricity across six Ukrainian regions.',[34.0,49.5,6.6,6.9],(t,l,s)=>{ua(t,s.t0,{fa:.5,col:'#20242c'});[[P9.che,'CHERNIHIV'],[P9.sum,'SUMY'],[P9.kha,'KHARKIV'],[P9.dni,'DNIPROPETROVSK'],[P9.don,'DONETSK'],[P9.zap,'ZAPORIZHZHIA']].forEach((p,i)=>pin9(p[0],p[1],t,s.t0+.2+i*.3,YL,{dy:[-52,-52,-52,-52,52,52][i]}));bottomTag('POWER CUTS FOR SOME CONSUMERS · ENERGY MINISTRY, 22 DEC 2026',t,s.t0+1.0);});
B('That relentless nightly surge','sc4',0.1,(t,l,s)=>{dim(.08);});
B('is colliding head-on with a dangerous gap','sd7',0.1,(t,l,s)=>{dim(.08);});
B('inside ukraine\'s air','sd2',0.1,(t,l,s)=>{dim(.08);});
B('fresh Patriot interceptor missiles are not arriving.','pq1',0.1,(t,l,s)=>{dim(.08);});
B('are not arriving','pq4',0.1,(t,l,s)=>{dim(.08);});
B('Without steady replacements','pt3',0.1,(t,l,s)=>{dim(.08);});
B('ground based interceptors','pt5',0.1,(t,l,s)=>{dim(.08);});
B('an unexpectedly heavy burden has fallen','gd3',0.1,(t,l,s)=>{dim(.08);tag('4 · 100 F-16s',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('ukraine\'s small fleet','gd4',0.1,(t,l,s)=>{dim(.08);});
B('forty f-16 fighter','gd2',0.1,(t,l,s)=>{dim(.08);});
B('According to figures highlighted by lawmakers','fj1',0.1,(t,l,s)=>{dim(.08);});
B('those existing f-16s','fj3',0.1,(t,l,s)=>{dim(.08);});
B('shooting down roughly forty percent','fj6',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('UKRAINIAN OFFICIALS: ~40% OF JET DRONES',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('jet powered drones','fj5',0.1,(t,l,s)=>{dim(.08);});
B('They have shifted from prestige symbols','ga1',0.1,(t,l,s)=>{dim(.08);});
B('into the backbone','ga8',0.1,(t,l,s)=>{dim(.08);});
B('sky defense that','ga2',0.1,(t,l,s)=>{dim(.08);});
B('That exact gap just triggered','cq1',0.1,(t,l,s)=>{dim(.08);});
B('bipartisan push on','cq3',0.1,(t,l,s)=>{dim(.08);});
B('More than sixty members of Congress,','cp2',0.1,(t,l,s)=>{dim(.08);});
B('representatives marcy kaptur','cp3',0.1,(t,l,s)=>{dim(.08);});
B('sent a formal letter to Defense Secretary','he1',0.1,(t,l,s)=>{dim(.08);});
B('and Secretary of State Marco Rubio urging','rb2',0.1,(t,l,s)=>{dim(.08);});
B('rubio urging the','rb3',0.1,(t,l,s)=>{dim(.08);});
B('to sell Ukraine at least one hundred','gc1',0.1,(t,l,s)=>{dim(.08);});
B('one hundred f-16','gc3',0.1,(t,l,s)=>{dim(.08);});
B('including seventeen aircraft','fm11',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('17 JETS COULD ARRIVE IN 2027',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('delivered in twenty','gb1',0.1,(t,l,s)=>{dim(.08);});
B('Look closely at the wording','cp4',0.1,(t,l,s)=>{dim(.08);});
B('Lawmakers aren\'t asking for free handouts;','fm6',0.1,(t,l,s)=>{dim(.08);});
B('they are pushing a direct sale','ge4',0.1,(t,l,s)=>{dim(.08);});
B('to keep ukraine\'s','fh5',0.1,(t,l,s)=>{dim(.08);});
B('while Patriot stocks remain tight.','pq3',0.1,(t,l,s)=>{dim(.08);});
S('Yet even as sixty lawmakers press the Pentagon',[-28,50,3.0,3.2],(t,l,s)=>{pin9(P9.was,'WASHINGTON',t,s.t0+.3,NB,{dy:-56});neon([P9.was,[-35,56],P9.brx],t,s.t0+1.0,1.8,RUC,{w:6});pin9(P9.brx,'EUROPE',t,s.t0+2.6,YL,{dy:-56});bigLbl('A MESSAGE TO EUROPE',[-32,20],t,s.t0+3.0,{size:84});bottomTag('21 DEC 2026',t,s.t0+1.0);},{sx:[[0,'whoosh_long',-20]]});
B('between the white house and','ed3',0.1,(t,l,s)=>{dim(.08);});
B('and this is the twist','kv3',0.1,(t,l,s)=>{dim(.08);tag('5 · THE ULTIMATUM',t,s.t0,C.amber);});
B('piece of today\'s','kv2',0.1,(t,l,s)=>{dim(.08);});
B('According to detailed reporting from Politico','cq2',0.1,(t,l,s)=>{dim(.08);});
B('wall street journal','ku1',0.1,(t,l,s)=>{dim(.08);});
B('operating through White House envoy','ku3',0.1,(t,l,s)=>{dim(.08);});
B('has delivered a stark condition','ku4',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('KUSHNER ANSWERED POLITICO IN WRITING',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('european allies the','ku5',0.1,(t,l,s)=>{dim(.08);});
B('The United States is warning that','ku6',0.1,(t,l,s)=>{dim(.08);});
B('not extend postwar','ku2',0.1,(t,l,s)=>{dim(.08);});
B('Article Five-style security guarantees','kv4',0.1,(t,l,s)=>{dim(.08);});
S('unless Europe and Russia first negotiate',[20,52,3.8,4.1],(t,l,s)=>{ru(t,s.t0,{fa:.3});pin9(P9.brx,'EUROPE',t,s.t0+.3,YL,{dy:-56});pin9(P9.mos,'RUSSIA',t,s.t0+.5,RUC,{dy:-56});neon([P9.brx,[20,55.5],P9.mos],t,s.t0+.7,1.2,'#ffffff',{w:6,dash:[14,9]});bigLbl('A NEW SECURITY DEAL FIRST',[20,64.5],t,s.t0+1.2,{size:76});bottomTag('KUSHNER, WRITTEN STATEMENT TO POLITICO · 21 DEC 2026',t,s.t0+1.0);});
B('Stop and absorb what that single sentence','ec1',0.1,(t,l,s)=>{dim(.08);});
B('means for nato','ec4',0.1,(t,l,s)=>{dim(.08);});
B('For years, European capitals assumed','ed2',0.1,(t,l,s)=>{dim(.08);});
B('american security guarantees','ed4',0.1,(t,l,s)=>{dim(.08);});
B('any eventual settlement','ed1',0.1,(t,l,s)=>{dim(.08);});
B('keeping Moscow deterred long after','kr3',0.1,(t,l,s)=>{dim(.08);});
B('guns fell silent','kr7',0.1,(t,l,s)=>{dim(.08);});
S('Washington is flipping the sequence upside down:',[14,50,3.4,3.6],(t,l,s)=>{ua(t,s.t0,{fa:.4});bigLbl('① EUROPE + RUSSIA AGREE',[14,60],t,s.t0+2.6,{size:76});if(t>s.t0+5.8)bigLbl('② THEN THE US DECIDES',[14,55],t,s.t0+5.8,{size:76});pin9(P9.kyv,'KYIV WAITS',t,s.t0+1.0,YL,{dy:56});bottomTag('THE ORDER WASHINGTON WANTS',t,s.t0+.8);});
B('only then does the United States','kr9',0.1,(t,l,s)=>{dim(.08);});
B('own guarantee on','kr8',0.1,(t,l,s)=>{dim(.08);});
B('The backlash across Europe','ec2',0.1,(t,l,s)=>{dim(.08);});
B('and sharp officials','kr6',0.1,(t,l,s)=>{dim(.08);});
S('Officials in multiple European capitals balked',[17,55,4.2,4.5],(t,l,s)=>{pin9(P9.sto,'SWEDEN: EUROPE "ALREADY HAS A SECURITY ARCHITECTURE"',t,s.t0+.3,NB,{dy:-56});pin9(P9.vil,'LITHUANIA: NOT THE RIGHT MOMENT',t,s.t0+1.4,YL,{dy:56});pin9(P9.brx,'EU COMMISSION: CEASEFIRE FIRST',t,s.t0+2.5,'#ffffff',{dy:56});bottomTag('REACTIONS REPORTED BY POLITICO / INTELLINEWS · 22 DEC 2026',t,s.t0+1.6);});
B('And look at how Moscow is playing','kr1',0.1,(t,l,s)=>{dim(.08);});
B('in real time','kr2',0.1,(t,l,s)=>{dim(.08);});
B('Kremlin spokesman Dmitry Peskov told reporters','kr5',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('PESKOV: "THE CEASEFIRE IS CONFIRMED" · 22 DEC 2026',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('russia\'s stated position','kr10',0.1,(t,l,s)=>{dim(.08);});
B('new year ceasefire','kr7',0.1,(t,l,s)=>{dim(.08);});
B('On camera, Moscow floats the language','pu1',0.1,(t,l,s)=>{dim(.08);});
B('of holiday pauses','pu2',0.1,(t,l,s)=>{dim(.08);});
B('wide security talks','pu2',0.1,(t,l,s)=>{dim(.08);});
S('in the dark, it fires one hundred twelve',[33,49,5.0,5.3],(t,l,s)=>{ru(t,s.t0,{fa:.4});ua(t,s.t0,{fa:.3});[[[38,51.5],P9.kha],[[39.5,48.5],P9.dni],[[34.4,45.6],P9.zap],[[36,52.6],P9.sum],[[33,52.6],P9.kyv]].forEach((r,i)=>neon(r,t,s.t0+.3+i*.25,1.0,RUC,{w:5}));bigLbl('112 IN ONE NIGHT',[32,51.4],t,s.t0+1.6,{size:92});bottomTag('JET-POWERED DRONES · NIGHT OF 21–22 DEC',t,s.t0+1.0);});
B('blacking out six Ukrainian regions','tf1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('SOME CONSUMERS IN SIX REGIONS',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('and testing whether Western air defenses','pt2',0.1,(t,l,s)=>{dim(.08);});
B('crack before spring','pt4',0.1,(t,l,s)=>{dim(.08);});
B('That brings you straight to the hardest','ga10',0.1,(t,l,s)=>{dim(.08);});
B('strategic question of','kv5',0.1,(t,l,s)=>{dim(.08);});
B('if Washington links Ukraine\'s postwar protection','ku6',0.1,(t,l,s)=>{dim(.08);});
B('protection to a','ku1',0.1,(t,l,s)=>{dim(.08);});
B('security deal with','ku5',0.1,(t,l,s)=>{dim(.08);});
B('will Europe hold its ground','ed3',0.1,(t,l,s)=>{dim(.08);});
B('kyiv\'s survival on','ed4',0.1,(t,l,s)=>{dim(.08);});
B('or will alliance unity start fracturing','gd4',0.1,(t,l,s)=>{dim(.08);});
B('under pressure drop','kv1',0.1,(t,l,s)=>{dim(.08);});
B('Drop your take in the comments','ec3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('SHOULD EUROPE PROTECT UKRAINE ALONE? COMMENT BELOW',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('down what happens','ed1',0.1,(t,l,s)=>{dim(.08);});
B('Now zoom out and look at all three','pq5',0.1,(t,l,s)=>{dim(.08);tag('6 · THE BIG PICTURE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('developments on one','pq6',0.1,(t,l,s)=>{dim(.08);});
B('because the cause-and-effect chain','fa2',0.1,(t,l,s)=>{dim(.08);});
B('is crystal clear','ab3',0.1,(t,l,s)=>{dim(.08);});
S('Ukraine cannot wait for Washington and Brussels',[-15,48,3.1,3.3],(t,l,s)=>{ua(t,s.t0,{flag:'flag_ua'});pin9(P9.was,'WASHINGTON',t,s.t0+.3,NB,{dy:-56});pin9(P9.brx,'BRUSSELS',t,s.t0+.7,YL,{dy:-56});neon([P9.was,[-35,55],P9.brx],t,s.t0+.8,1.2,GR,{w:4,dash:[10,9]});neon([P9.brx,P9.kyv],t,s.t0+1.6,1.0,GR,{w:4,dash:[10,9]});pin9(P9.kyv,'KYIV',t,s.t0+2.0,'#ffffff',{dy:56});bottomTag('TWO CAPITALS ARGUE · ONE CANNOT WAIT',t,s.t0+1.4);});
B('and it cannot gamble its cities','zk2',0.1,(t,l,s)=>{dim(.08);});
B('on Patriot deliveries that aren\'t arriving.','pt1',0.1,(t,l,s)=>{dim(.08);});
B('That is why Kyiv is racing to','fb10',0.1,(t,l,s)=>{dim(.08);});
B('produce mach four','ac5',0.1,(t,l,s)=>{dim(.08);});
B('ballistic missiles at half the Western price tag,','fl4',0.1,(t,l,s)=>{dim(.08);});
B('western price tag','pt6',0.1,(t,l,s)=>{dim(.08);});
S('chewing through Russia\'s backup corridors into Crimea',[34.9,45.6,8.0,8.3],(t,l,s)=>{ru(t,s.t0,{fa:.3});[[P9.arm,'ARMIANSK'],[P9.chn,'CHONHAR'],[P9.hen,'HENICHESK'],[P9.ker,'CRIMEAN BRIDGE']].forEach((p,i)=>{bm(p[0],t,s.t0+.3+i*.6);pin9(p[0],p[1],t,s.t0+.4+i*.6,i==2?RUC:YL,{dy:[-56,56,-56,56][i]});});bottomTag('EVERY ROUTE INTO CRIMEA HAS BEEN HIT IN 2026',t,s.t0+1.4);});
B('Self-reliance isn\'t a slogan anymore','ac4',0.1,(t,l,s)=>{dim(.08);});
B('it is Ukraine\'s insurance policy','fl2',0.1,(t,l,s)=>{dim(.08);});
B('against diplomatic shocks','fl6',0.1,(t,l,s)=>{dim(.08);});
B('Three concrete flashpoints','ab2',0.1,(t,l,s)=>{dim(.08);tag('7 · WHAT TO WATCH',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('this winter race','ab1',0.1,(t,l,s)=>{dim(.08);});
B('twenty seven first','pq2',0.1,(t,l,s)=>{dim(.08);});
B('production speed.','fb9',0.1,(t,l,s)=>{dim(.08);});
B('A single confirmed strike proves','ax4',0.1,(t,l,s)=>{dim(.08);});
B('yet battlefield math only shifts','fb11',0.1,(t,l,s)=>{dim(.08);});
B('if fire point','fb8',0.1,(t,l,s)=>{dim(.08);});
B('fp-7 from headline','fb4',0.1,(t,l,s)=>{dim(.08);});
B('into steady monthly barrages','fl6',0.1,(t,l,s)=>{dim(.08);});
B('capable of hammering Russian logistics hubs','se8',0.1,(t,l,s)=>{dim(.08);});
B('airfields deep behind','se7',0.1,(t,l,s)=>{dim(.08);});
B('Second, the fate of the one hundred','he2',0.1,(t,l,s)=>{dim(.08);});
B('one hundred f-16','fm8',0.1,(t,l,s)=>{dim(.08);});
B('Watch how Defense Secretary Pete Hegseth','he3',0.1,(t,l,s)=>{dim(.08);});
B('and Secretary of State Marco Rubio respond','rb1',0.1,(t,l,s)=>{dim(.08);});
B('to those sixty','rb4',0.1,(t,l,s)=>{dim(.08);});
B('because with Russia sending over','sd8',0.1,(t,l,s)=>{dim(.08);});
B('powered drones a','sd4',0.1,(t,l,s)=>{dim(.08);});
B('thirty to forty existing jets cannot','fm10',0.1,(t,l,s)=>{dim(.08);});
B('shoulder forty percent','fm1',0.1,(t,l,s)=>{dim(.08);});
B('indefinitely without reinforcements.','fm2',0.1,(t,l,s)=>{dim(.08);});
B('And third, Europe\'s answer','ec4',0.1,(t,l,s)=>{dim(.08);});
B('washington\'s ultimatum watch','ec1',0.1,(t,l,s)=>{dim(.08);});
S('Watch whether major European powers reject',[14,51,4.0,4.3],(t,l,s)=>{[[P9.lon,'LONDON'],[P9.par,'PARIS'],[P9.brl,'BERLIN'],[P9.rom,'ROME']].forEach((p,i)=>pin9(p[0],p[1],t,s.t0+.3+i*.4,YL,{dy:i%2?52:-52}));ru(t,s.t0,{fa:.3});neon([P9.mos,[25,54],P9.brl],t,s.t0+2.0,1.6,RUC,{w:5,dash:[14,9]});pin9(P9.mos,'MOSCOW',t,s.t0+2.0,RUC,{dy:-56});bottomTag('WHO SITS DOWN WITH THE KREMLIN?',t,s.t0+1.4);});
B('or whether mounting war fatigue','kr6',0.1,(t,l,s)=>{dim(.08);});
B('pushes key capitals','ed2',0.1,(t,l,s)=>{dim(.08);});
B('that the Kremlin can exploit','kr8',0.1,(t,l,s)=>{dim(.08);});
B('divide nato from','kr9',0.1,(t,l,s)=>{dim(.08);});
B('From a Mach four missile lifting off','ac2',0.1,(t,l,s)=>{dim(.08);});
S('to a damaged backup bridge outside Crimea,',[34.6,46.0,8.6,9.0],(t,l,s)=>{ru(t,s.t0,{fa:.25});ping(P9.hen,t,s.t0+.2,RUC,70);pin9(P9.hen,'HENICHESK',t,s.t0+.3,RUC,{dy:-56});neon(SPIT,t,s.t0+.5,1.2,YL,{w:7});});
B('to a tense standoff between','ac1',0.1,(t,l,s)=>{dim(.08);});
B('the battlefield war and the diplomatic war','fa2',0.1,(t,l,s)=>{dim(.08);});
B('war just collided','fa8',0.1,(t,l,s)=>{dim(.08);});
B('This story is moving fast.','ab1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('SUBSCRIBE TO NORTHBOUND',W/2,H-150,YL,A(t,s.t0+.5,.3));});
