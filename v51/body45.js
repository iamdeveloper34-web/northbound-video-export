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
Object.assign(P9,{krm:[33.42,49.07],chk:[32.06,49.44],svo:[37.41,55.97],vko:[37.29,55.60],dme:[37.90,55.41],yar:[39.89,57.63],spa:[38.13,56.31],per:[38.85,56.74],bgd:[36.58,50.60],kur:[36.19,51.73],klg:[36.26,54.51],tul:[37.62,54.20],orl:[36.08,52.97],vrn:[39.20,51.67],sml:[32.05,54.78],rzn:[39.74,54.63],tve:[35.90,56.86],nik:[34.40,47.57],syk:[35.51,48.32],ode:[30.72,46.48],nbr:[30.536,50.4906],nyc:[-74.0,40.71]});
const DNR=[[30.55,51.25],[30.52,50.45],[31.45,49.75],[32.06,49.44],[33.42,49.07],[34.5,48.6],[35.05,48.46],[35.14,47.84],[34.4,47.55],[33.4,46.8],[32.62,46.64],[32.3,46.55]];
const MSKTGT=[[P9.sum,[36.0,54.2],P9.mos],[P9.che,[33.6,54.0],P9.mos],[P9.kha,[38.4,53.2],P9.mos],[P9.kha,P9.vrn,P9.rzn],[P9.sum,P9.orl,P9.tul]];
// ======================= NB33 =======================

Object.assign(V,{na1:['foot/v51/na1.mp4','Kyiv under missile attack, 22 Dec 2026 · olegcarbo (eyewitness video)'],nb1:['foot/v51/nb1.mp4','Kyiv, night of 22 Dec 2026 · Kyiv INFO (eyewitness video)'],nb2:['foot/v51/nb2.mp4','Kyiv, night of 22 Dec 2026 · Kyiv INFO (eyewitness video)'],zp2:['foot/v51/zp2.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine'],zv1:['foot/v51/zv1.mp4','Volodymyr Zelenskyy, evening address, 10 Dec 2026 (archive) · Office of the President of Ukraine'],zp13:['foot/v51/zp13.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine'],mv2:['foot/v51/mv2.mp4','Moscow City business district (archive) · VideoFlyRu'],ne1:['foot/v51/ne1.mp4','Lights go out in Kyiv, 22 Dec 2026 (exact location unverified) · Kyiv Post'],da6:['foot/v51/da6.mp4','Rescue work in Kyiv, 23 Dec 2026 · State Emergency Service, Kyiv'],mb1:['foot/v51/mb1.mp4','Fire in Sviatoshynskyi district, Kyiv, night of 22–23 Dec 2026 · Kyiv INFO'],bo2:['foot/v51/bo2.mp4','Blackout on Kyiv\'s left bank, 22 Dec 2026 · Yan Dobronosov / Telegraf'],sa2:['foot/v51/sa2.mp4','Sheremetyevo airport, Moscow, 23 Dec 2026 · passenger video'],sa1:['foot/v51/sa1.mp4','Sheremetyevo airport, Moscow, 23 Dec 2026 · passenger video'],ck1:['foot/v51/ck1.mp4','Kremlin clock at midnight, Moscow, 1 Jan 2025 (archive) · Kremlin'],ck2:['foot/v51/ck2.mp4','Kremlin clock at midnight, Moscow, 1 Jan 2025 (archive) · Kremlin'],ck3:['foot/v51/ck3.mp4','Kremlin clock at midnight, Moscow, 1 Jan 2025 (archive) · Kremlin'],pu2:['foot/v51/pu2.mp4','Vladimir Putin, Red Square, 4 Nov 2026 (archive) · kremlin.ru'],zp11:['foot/v51/zp11.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine'],zp10:['foot/v51/zp10.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine'],ea3:['foot/v51/ea3.mp4','Easter service for Ukrainian troops, 12 Apr 2026 (archive) · 46th Airmobile Brigade'],nc1:['foot/v51/nc1.mp4','Kyiv under attack, 22 Dec 2026 · Yan Dobronosov / Telegraf'],nd1:['foot/v51/nd1.mp4','Home security camera, Kyiv, 22 Dec 2026, 23:33 · Kateryna Lisunova'],nc5:['foot/v51/nc5.mp4','Kyiv under attack, 22 Dec 2026 · Yan Dobronosov / Telegraf'],nc2:['foot/v51/nc2.mp4','Kyiv under attack, 22 Dec 2026 · Yan Dobronosov / Telegraf'],na2:['foot/v51/na2.mp4','Kyiv under missile attack, 22 Dec 2026 · olegcarbo (eyewitness video)'],da3:['foot/v51/da3.mp4','Rescue work in Kyiv, 23 Dec 2026 · State Emergency Service, Kyiv'],da5:['foot/v51/da5.mp4','Rescue work in Kyiv, 23 Dec 2026 · State Emergency Service, Kyiv'],da7:['foot/v51/da7.mp4','Rescue work in Kyiv, 23 Dec 2026 · State Emergency Service, Kyiv'],ma10:['foot/v51/ma10.mp4','Solomianskyi district, Kyiv, 23 Dec 2026 · Movenko (Instagram)'],ma8:['foot/v51/ma8.mp4','Solomianskyi district, Kyiv, 23 Dec 2026 · Movenko (Instagram)'],ma5:['foot/v51/ma5.mp4','Solomianskyi district, Kyiv, 23 Dec 2026 · Movenko (Instagram)'],ma1:['foot/v51/ma1.mp4','Solomianskyi district, Kyiv, 23 Dec 2026 · Movenko (Instagram)'],da4:['foot/v51/da4.mp4','Rescue work in Kyiv, 23 Dec 2026 · State Emergency Service, Kyiv'],da2:['foot/v51/da2.mp4','Rescue work in Kyiv, 23 Dec 2026 · State Emergency Service, Kyiv'],ma4:['foot/v51/ma4.mp4','Solomianskyi district, Kyiv, 23 Dec 2026 · Movenko (Instagram)'],mc4:['foot/v51/mc4.mp4','Damaged homes, Solomianskyi district, Kyiv, night of 22–23 Dec 2026 · Yan Dobronosov / Telegraf'],mc5:['foot/v51/mc5.mp4','Damaged homes, Solomianskyi district, Kyiv, night of 22–23 Dec 2026 · Yan Dobronosov / Telegraf'],bo1:['foot/v51/bo1.mp4','Blackout on Kyiv\'s left bank, 22 Dec 2026 · Yan Dobronosov / Telegraf'],bo3:['foot/v51/bo3.mp4','Blackout on Kyiv\'s left bank, 22 Dec 2026 · Yan Dobronosov / Telegraf'],me2:['foot/v51/me2.mp4','Sheltering in the Kyiv metro, 23 Dec 2026 · Ukrinform'],me4:['foot/v51/me4.mp4','Sheltering in the Kyiv metro, 23 Dec 2026 · Ukrinform'],mg3:['foot/v51/mg3.mp4','Sheltering in the Kyiv metro, 23 Dec 2026 · Vechirniy Kyiv'],mf2:['foot/v51/mf2.mp4','Sheltering in the Kyiv metro, 23 Dec 2026 · Novyny.LIVE'],me3:['foot/v51/me3.mp4','Sheltering in the Kyiv metro, 23 Dec 2026 · Ukrinform'],oa3:['foot/v51/oa3.mp4','Kyiv\'s Northern Bridge (archive), Feb 2022 · Dmitry Nevlad'],oa7:['foot/v51/oa7.mp4','Kyiv\'s Northern Bridge (archive), Feb 2022 · Dmitry Nevlad'],oa2:['foot/v51/oa2.mp4','Kyiv\'s Northern Bridge (archive), Feb 2022 · Dmitry Nevlad'],ts1:['foot/v51/ts1.mp4','Bus stop crowds, Troieshchyna, Kyiv, 23 Dec 2026 · Nasha Troieshchka'],tu2:['foot/v51/tu2.mp4','Rerouted bus, Kyiv, 23 Dec 2026 · Valera Pavlenko (eyewitness video)'],tu1:['foot/v51/tu1.mp4','Rerouted bus, Kyiv, 23 Dec 2026 · Valera Pavlenko (eyewitness video)'],oa6:['foot/v51/oa6.mp4','Kyiv\'s Northern Bridge (archive), Feb 2022 · Dmitry Nevlad'],oa4:['foot/v51/oa4.mp4','Kyiv\'s Northern Bridge (archive), Feb 2022 · Dmitry Nevlad'],zp8:['foot/v51/zp8.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine'],zq3:['foot/v51/zq3.mp4','Damaged shop, Zaporizhzhia, 22 Dec 2026 · 5 Redaktsiya'],zt1:['foot/v51/zt1.mp4','Burned homes and cars, Zaporizhzhia, 23 Dec 2026 · Sichemo'],zt2:['foot/v51/zt2.mp4','Burned homes and cars, Zaporizhzhia, 23 Dec 2026 · Sichemo'],zp4:['foot/v51/zp4.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine'],zr1:['foot/v51/zr1.mp4','House fire, Voznesenivskyi district, Zaporizhzhia, 22 Dec 2026 · Truexa Zaporizhzhia'],zr2:['foot/v51/zr2.mp4','House fire, Voznesenivskyi district, Zaporizhzhia, 22 Dec 2026 · Truexa Zaporizhzhia'],kw1:['foot/v51/kw1.mp4','Kremlin wall, Moscow, 22 Jun 2026 (archive) · kremlin.ru'],kw3:['foot/v51/kw3.mp4','Kremlin wall, Moscow, 22 Jun 2026 (archive) · kremlin.ru'],kx3:['foot/v51/kx3.mp4','Moscow, 22 Jun 2026 (archive) · kremlin.ru'],kx2:['foot/v51/kx2.mp4','Moscow, 22 Jun 2026 (archive) · kremlin.ru'],kx4:['foot/v51/kx4.mp4','Moscow, 22 Jun 2026 (archive) · kremlin.ru'],zt3:['foot/v51/zt3.mp4','Burned homes and cars, Zaporizhzhia, 23 Dec 2026 · Sichemo'],yc3:['foot/v51/yc3.mp4','Zelenskyy at the European Council, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],yc4:['foot/v51/yc4.mp4','Zelenskyy at the European Council, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],yb1:['foot/v51/yb1.mp4','Zelenskyy arrives at the Europa building, Brussels, 17 Dec 2026 · EU Audiovisual Service'],yb2:['foot/v51/yb2.mp4','Zelenskyy arrives at the Europa building, Brussels, 17 Dec 2026 · EU Audiovisual Service'],oa5:['foot/v51/oa5.mp4','Kyiv\'s Northern Bridge (archive), Feb 2022 · Dmitry Nevlad'],oa1:['foot/v51/oa1.mp4','Kyiv\'s Northern Bridge (archive), Feb 2022 · Dmitry Nevlad'],tu3:['foot/v51/tu3.mp4','Rerouted bus, Kyiv, 23 Dec 2026 · Valera Pavlenko (eyewitness video)'],kb1:['foot/v51/kb1.mp4','Strike in Kremenchuk, 22 Dec 2026 · divannyevoini (monitoring)'],ob1:['foot/v51/ob1.mp4','Kyiv\'s Northern Bridge (archive), Apr 2021 · SkyBrick'],kc3:['foot/v51/kc3.mp4','Kriukivskyi bridge, Kremenchuk, 22 Dec 2026 · VerityLine (monitoring)'],kc1:['foot/v51/kc1.mp4','Kriukivskyi bridge, Kremenchuk, 22 Dec 2026 · VerityLine (monitoring)'],ob2:['foot/v51/ob2.mp4','Kyiv\'s Northern Bridge (archive), Apr 2021 · SkyBrick'],zp6:['foot/v51/zp6.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine'],ob3:['foot/v51/ob3.mp4','Kyiv\'s Northern Bridge (archive), Apr 2021 · SkyBrick'],zp14:['foot/v51/zp14.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine'],zp12:['foot/v51/zp12.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine'],ob4:['foot/v51/ob4.mp4','Kyiv\'s Northern Bridge (archive), Apr 2021 · SkyBrick'],zs4:['foot/v51/zs4.mp4','Zaporizhzhia, 23 Dec 2026 · 5 Redaktsiya'],zp9:['foot/v51/zp9.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine'],zp7:['foot/v51/zp7.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine'],zs3:['foot/v51/zs3.mp4','Zaporizhzhia, 23 Dec 2026 · 5 Redaktsiya'],zs1:['foot/v51/zs1.mp4','Zaporizhzhia, 23 Dec 2026 · 5 Redaktsiya'],nc6:['foot/v51/nc6.mp4','Kyiv under attack, 22 Dec 2026 · Yan Dobronosov / Telegraf'],nc4:['foot/v51/nc4.mp4','Kyiv under attack, 22 Dec 2026 · Yan Dobronosov / Telegraf'],pg1:['foot/v51/pg1.mp4','German Patriot live fire, Crete (archive), Oct 2022 · DVIDS / NATO'],pg4:['foot/v51/pg4.mp4','German Patriot live fire, Crete (archive), Oct 2022 · DVIDS / NATO'],nd2:['foot/v51/nd2.mp4','Home security camera, Kyiv, 22 Dec 2026, 23:33 · Kateryna Lisunova'],pa1:['foot/v51/pa1.mp4','Patriot live fire, Fort Bliss, Texas (archive), Aug 2025 · DVIDS'],pa2:['foot/v51/pa2.mp4','Patriot live fire, Fort Bliss, Texas (archive), Aug 2025 · DVIDS'],nb4:['foot/v51/nb4.mp4','Kyiv, night of 22 Dec 2026 · Kyiv INFO (eyewitness video)'],nb3:['foot/v51/nb3.mp4','Kyiv, night of 22 Dec 2026 · Kyiv INFO (eyewitness video)'],mv6:['foot/v51/mv6.mp4','Moscow City business district (archive) · VideoFlyRu'],mv5:['foot/v51/mv5.mp4','Moscow City business district (archive) · VideoFlyRu'],pz1:['foot/v51/pz1.mp4','Pantsir-S air defence, Jan 2026 (archive) · Russian Ministry of Defence'],pz2:['foot/v51/pz2.mp4','Pantsir-S air defence, Jan 2026 (archive) · Russian Ministry of Defence'],mv3:['foot/v51/mv3.mp4','Moscow City business district (archive) · VideoFlyRu'],mv4:['foot/v51/mv4.mp4','Moscow City business district (archive) · VideoFlyRu'],mo4:['foot/v51/mo4.mp4','Moscow City business district (archive) · Drone Snap'],mo3:['foot/v51/mo3.mp4','Moscow City business district (archive) · Drone Snap'],mo5:['foot/v51/mo5.mp4','Moscow City business district (archive) · Drone Snap'],mw5:['foot/v51/mw5.mp4','Central Moscow in winter, Jan 2021 (archive) · Good Walkers'],mw3:['foot/v51/mw3.mp4','Central Moscow in winter, Jan 2021 (archive) · Good Walkers'],sa3:['foot/v51/sa3.mp4','Sheremetyevo airport, Moscow, 23 Dec 2026 · passenger video'],dn2:['foot/v51/dn2.mp4','Domodedovo airport, Moscow, 23 Dec 2026 · passenger video'],sc1:['foot/v51/sc1.mp4','Sheremetyevo airport, Moscow, 23 Dec 2026 · passenger video'],dm1:['foot/v51/dm1.mp4','Domodedovo airport, Moscow, 23 Dec 2026 · passenger video'],dm4:['foot/v51/dm4.mp4','Domodedovo airport, Moscow, 23 Dec 2026 · passenger video'],dm5:['foot/v51/dm5.mp4','Domodedovo airport, Moscow, 23 Dec 2026 · passenger video'],lb3:['foot/v51/lb3.mp4','Ukrainian long-range night launches (archive), Nov 2025 · General Staff of Ukraine'],ld2:['foot/v51/ld2.mp4','Ukrainian deep-strike drone take-off (archive), Sep 2026 · Unmanned Systems Forces'],lb1:['foot/v51/lb1.mp4','Ukrainian long-range night launches (archive), Nov 2025 · General Staff of Ukraine'],lc5:['foot/v51/lc5.mp4','FP-1 drone launch preparation (archive), Oct 2026 · Fire Point'],py3:['foot/v51/py3.mp4','Pantsir-S air defence, Dec 2025 (archive) · Russian Ministry of Defence'],dn1:['foot/v51/dn1.mp4','Domodedovo airport, Moscow, 23 Dec 2026 · passenger video'],dn3:['foot/v51/dn3.mp4','Domodedovo airport, Moscow, 23 Dec 2026 · passenger video'],lc3:['foot/v51/lc3.mp4','FP-1 drone launch preparation (archive), Oct 2026 · Fire Point'],lc6:['foot/v51/lc6.mp4','FP-1 drone launch preparation (archive), Oct 2026 · Fire Point'],ft1:['foot/v51/ft1.mp4','FP-7 strike, occupied Kherson region, 22 Dec 2026 · Volodymyr Zelenskyy / Telegram'],ft3:['foot/v51/ft3.mp4','FP-7 strike, occupied Kherson region, 22 Dec 2026 · Volodymyr Zelenskyy / Telegram'],ft4:['foot/v51/ft4.mp4','FP-7 strike, occupied Kherson region, 22 Dec 2026 · Volodymyr Zelenskyy / Telegram'],fv4:['foot/v51/fv4.mp4','FP-7 test launch, Feb 2026 (archive) · Fire Point'],fv1:['foot/v51/fv1.mp4','FP-7 test launch, Feb 2026 (archive) · Fire Point'],fw3:['foot/v51/fw3.mp4','Fire Point missile factory, May 2026 (archive) · Fire Point'],kn2:['foot/v51/kn2.mp4','The Kremlin at night, 1 Jan 2025 (archive) · Kremlin'],kn1:['foot/v51/kn1.mp4','The Kremlin at night, 1 Jan 2025 (archive) · Kremlin'],ka1:['foot/v51/ka1.mp4','Red Square, Moscow, 4 Nov 2026 (archive) · kremlin.ru'],pu3:['foot/v51/pu3.mp4','Vladimir Putin, Red Square, 4 Nov 2026 (archive) · kremlin.ru'],pu1:['foot/v51/pu1.mp4','Vladimir Putin, Red Square, 4 Nov 2026 (archive) · kremlin.ru'],cp2:['foot/v51/cp2.mp4','US Capitol, Washington, Jan 2019 (archive) · Architect of the Capitol'],yc5:['foot/v51/yc5.mp4','Zelenskyy at the European Council, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],yc2:['foot/v51/yc2.mp4','Zelenskyy at the European Council, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],mx1:['foot/v51/mx1.mp4','Emmanuel Macron, European summit, Copenhagen, 2 Oct 2025 (archive) · Élysée'],mx2:['foot/v51/mx2.mp4','Emmanuel Macron, European summit, Copenhagen, 2 Oct 2025 (archive) · Élysée'],ka2:['foot/v51/ka2.mp4','Red Square, Moscow, 4 Nov 2026 (archive) · kremlin.ru'],lb2:['foot/v51/lb2.mp4','Ukrainian long-range night launches (archive), Nov 2025 · General Staff of Ukraine'],cy1:['foot/v51/cy1.mp4','Flash near the Crimean Bridge, Kerch, 20 Dec 2026 · CCTV via falconintel'],xb2:['foot/v51/xb2.mp4','Crimean Bridge from above, Mar 2019 (archive) · Russian official video'],kw2:['foot/v51/kw2.mp4','Kremlin wall, Moscow, 22 Jun 2026 (archive) · kremlin.ru'],kw5:['foot/v51/kw5.mp4','Kremlin wall, Moscow, 22 Jun 2026 (archive) · kremlin.ru'],kx1:['foot/v51/kx1.mp4','Moscow, 22 Jun 2026 (archive) · kremlin.ru'],zn2:['foot/v51/zn2.mp4','Zelenskyy and Rutte at NATO HQ, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],zn1:['foot/v51/zn1.mp4','Zelenskyy and Rutte at NATO HQ, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],zn4:['foot/v51/zn4.mp4','Zelenskyy and Rutte at NATO HQ, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],zn5:['foot/v51/zn5.mp4','Zelenskyy and Rutte at NATO HQ, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],kn3:['foot/v51/kn3.mp4','The Kremlin at night, 1 Jan 2025 (archive) · Kremlin'],ed6:['foot/v51/ed6.mp4','Berlaymont building, Brussels, 23 Nov 2026 (archive) · EC Audiovisual Service'],ed5:['foot/v51/ed5.mp4','Berlaymont building, Brussels, 23 Nov 2026 (archive) · EC Audiovisual Service'],yc1:['foot/v51/yc1.mp4','Zelenskyy at the European Council, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],yc6:['foot/v51/yc6.mp4','Zelenskyy at the European Council, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],eb2:['foot/v51/eb2.mp4','Easter service, Moscow, 12 Apr 2026 (archive) · Russian Orthodox Church'],ea1:['foot/v51/ea1.mp4','Easter service for Ukrainian troops, 12 Apr 2026 (archive) · 46th Airmobile Brigade'],ea5:['foot/v51/ea5.mp4','Easter service for Ukrainian troops, 12 Apr 2026 (archive) · 46th Airmobile Brigade'],ea8:['foot/v51/ea8.mp4','Easter service for Ukrainian troops, 12 Apr 2026 (archive) · 46th Airmobile Brigade'],eb3:['foot/v51/eb3.mp4','Easter service, Moscow, 12 Apr 2026 (archive) · Russian Orthodox Church'],ea2:['foot/v51/ea2.mp4','Easter service for Ukrainian troops, 12 Apr 2026 (archive) · 46th Airmobile Brigade'],ea6:['foot/v51/ea6.mp4','Easter service for Ukrainian troops, 12 Apr 2026 (archive) · 46th Airmobile Brigade'],ea4:['foot/v51/ea4.mp4','Easter service for Ukrainian troops, 12 Apr 2026 (archive) · 46th Airmobile Brigade'],ea7:['foot/v51/ea7.mp4','Easter service for Ukrainian troops, 12 Apr 2026 (archive) · 46th Airmobile Brigade'],eb5:['foot/v51/eb5.mp4','Easter service, Moscow, 12 Apr 2026 (archive) · Russian Orthodox Church'],me1:['foot/v51/me1.mp4','Sheltering in the Kyiv metro, 23 Dec 2026 · Ukrinform'],me6:['foot/v51/me6.mp4','Sheltering in the Kyiv metro, 23 Dec 2026 · Ukrinform'],mg2:['foot/v51/mg2.mp4','Sheltering in the Kyiv metro, 23 Dec 2026 · Vechirniy Kyiv'],mg1:['foot/v51/mg1.mp4','Sheltering in the Kyiv metro, 23 Dec 2026 · Vechirniy Kyiv'],ku1:['foot/v51/ku1.mp4','Coalition of the Willing leaders, Berlin, 19 Nov 2026 (archive) · Élysée'],ku5:['foot/v51/ku5.mp4','Jared Kushner and Emmanuel Macron, Berlin, 19 Nov 2026 (archive) · Élysée'],ku2:['foot/v51/ku2.mp4','Jared Kushner and Emmanuel Macron, Berlin, 19 Nov 2026 (archive) · Élysée'],ku6:['foot/v51/ku6.mp4','Jared Kushner and Emmanuel Macron, Berlin, 19 Nov 2026 (archive) · Élysée'],cp1:['foot/v51/cp1.mp4','US Capitol, Washington, Jan 2019 (archive) · Architect of the Capitol'],cp3:['foot/v51/cp3.mp4','US Capitol, Washington, Jan 2019 (archive) · Architect of the Capitol'],ku4:['foot/v51/ku4.mp4','Jared Kushner and Emmanuel Macron, Berlin, 19 Nov 2026 (archive) · Élysée'],ku3:['foot/v51/ku3.mp4','Jared Kushner and Emmanuel Macron, Berlin, 19 Nov 2026 (archive) · Élysée'],ka3:['foot/v51/ka3.mp4','Red Square, Moscow, 4 Nov 2026 (archive) · kremlin.ru'],ma6:['foot/v51/ma6.mp4','Solomianskyi district, Kyiv, 23 Dec 2026 · Movenko (Instagram)'],ma11:['foot/v51/ma11.mp4','Solomianskyi district, Kyiv, 23 Dec 2026 · Movenko (Instagram)'],ee2:['foot/v51/ee2.mp4','Europa building, Brussels, 19 Nov 2026 (archive) · EC Audiovisual Service'],ed1:['foot/v51/ed1.mp4','Berlaymont building, Brussels, 23 Nov 2026 (archive) · EC Audiovisual Service'],ed2:['foot/v51/ed2.mp4','Berlaymont building, Brussels, 23 Nov 2026 (archive) · EC Audiovisual Service'],ee6:['foot/v51/ee6.mp4','Europa building, Brussels, 19 Nov 2026 (archive) · EC Audiovisual Service'],ee5:['foot/v51/ee5.mp4','Europa building, Brussels, 19 Nov 2026 (archive) · EC Audiovisual Service'],ee1:['foot/v51/ee1.mp4','Europa building, Brussels, 19 Nov 2026 (archive) · EC Audiovisual Service'],mw8:['foot/v51/mw8.mp4','Central Moscow in winter, Jan 2021 (archive) · Good Walkers'],fw4:['foot/v51/fw4.mp4','Fire Point missile factory, May 2026 (archive) · Fire Point'],fw6:['foot/v51/fw6.mp4','Fire Point missile factory, May 2026 (archive) · Fire Point'],yb3:['foot/v51/yb3.mp4','Zelenskyy arrives at the Europa building, Brussels, 17 Dec 2026 · EU Audiovisual Service'],lb4:['foot/v51/lb4.mp4','Ukrainian long-range night launches (archive), Nov 2025 · General Staff of Ukraine'],fw1:['foot/v51/fw1.mp4','Fire Point missile factory, May 2026 (archive) · Fire Point'],fw5:['foot/v51/fw5.mp4','Fire Point missile factory, May 2026 (archive) · Fire Point'],po1:['foot/v51/po1.mp4','Prisoner exchange, 16 Dec 2026 · Coordination Headquarters, Ukraine'],po4:['foot/v51/po4.mp4','Prisoner exchange, 16 Dec 2026 · Coordination Headquarters, Ukraine'],po9:['foot/v51/po9.mp4','Prisoner exchange, 16 Dec 2026 · Coordination Headquarters, Ukraine'],po8:['foot/v51/po8.mp4','Prisoner exchange, 16 Dec 2026 · Coordination Headquarters, Ukraine'],po7:['foot/v51/po7.mp4','Prisoner exchange, 16 Dec 2026 · Coordination Headquarters, Ukraine'],po6:['foot/v51/po6.mp4','Prisoner exchange, 16 Dec 2026 · Coordination Headquarters, Ukraine'],me5:['foot/v51/me5.mp4','Sheltering in the Kyiv metro, 23 Dec 2026 · Ukrinform'],me7:['foot/v51/me7.mp4','Sheltering in the Kyiv metro, 23 Dec 2026 · Ukrinform'],mc3:['foot/v51/mc3.mp4','Damaged homes, Solomianskyi district, Kyiv, night of 22–23 Dec 2026 · Yan Dobronosov / Telegraf'],mf1:['foot/v51/mf1.mp4','Sheltering in the Kyiv metro, 23 Dec 2026 · Novyny.LIVE'],mc1:['foot/v51/mc1.mp4','Damaged homes, Solomianskyi district, Kyiv, night of 22–23 Dec 2026 · Yan Dobronosov / Telegraf'],mc2:['foot/v51/mc2.mp4','Damaged homes, Solomianskyi district, Kyiv, night of 22–23 Dec 2026 · Yan Dobronosov / Telegraf'],dm2:['foot/v51/dm2.mp4','Domodedovo airport, Moscow, 23 Dec 2026 · passenger video'],dn4:['foot/v51/dn4.mp4','Domodedovo airport, Moscow, 23 Dec 2026 · passenger video'],sc2:['foot/v51/sc2.mp4','Sheremetyevo airport, Moscow, 23 Dec 2026 · passenger video'],zn6:['foot/v51/zn6.mp4','Zelenskyy and Rutte at NATO HQ, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],zn3:['foot/v51/zn3.mp4','Zelenskyy and Rutte at NATO HQ, Brussels, 17 Dec 2026 · Office of the President of Ukraine'],fv2:['foot/v51/fv2.mp4','FP-7 test launch, Feb 2026 (archive) · Fire Point'],ma7:['foot/v51/ma7.mp4','Solomianskyi district, Kyiv, 23 Dec 2026 · Movenko (Instagram)'],ma3:['foot/v51/ma3.mp4','Solomianskyi district, Kyiv, 23 Dec 2026 · Movenko (Instagram)'],cp4:['foot/v51/cp4.mp4','US Capitol, Washington, Jan 2019 (archive) · Architect of the Capitol'],ec1:['foot/v51/ec1.mp4','Europa building, Brussels, 4 Dec 2026 (archive) · EC Audiovisual Service'],zp15:['foot/v51/zp15.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine'],zp5:['foot/v51/zp5.mp4','Zaporizhzhia, 22 Dec 2026 · State Emergency Service of Ukraine']});
B('Explosions over Kyiv at night.','na1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('ORIGINAL SOUND · KYIV, 22 DEC 2026',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('Hours before a Christmas ceasefire,','nb1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('russia fired about','nb2',0.1,(t,l,s)=>{dim(.08);});
B('ballistic missiles at Ukraine.','zp2',0.1,(t,l,s)=>{dim(.08);});
B('That count comes from President Zelenskyy.','zv1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('ZELENSKYY: ALMOST 30 BALLISTIC MISSILES',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('At least fourteen people were killed.','zp13',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('AT LEAST 14 KILLED · 23 DEC 2026',W/2,H-150,YL,A(t,s.t0+.5,.3));});
S('The same night, Moscow says it shot down',[35.0,53.0,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.35});MSKTGT.forEach((r,i)=>neon(r,t,s.t0+.4+i*.35,1.6,YL,{w:5}));pin9(P9.mos,'MOSCOW',t,s.t0+1.2,RUC,{dy:-56});bigLbl('852 DRONES CLAIMED',[35.0,61.0],t,s.t0+1.6,{size:104});bottomTag('RUSSIAN DEFENCE MINISTRY FIGURE · NOT VERIFIED',t,s.t0+1.8);},{sx:[[0,'whoosh_long',-20]]});
B('with hundreds of them heading','mv2',0.1,(t,l,s)=>{dim(.08);});
B('This is what the final night before','ne1',0.1,(t,l,s)=>{dim(.08);});
B('a truce looked','da6',0.1,(t,l,s)=>{dim(.08);});
B('In Kyiv, apartment blocks burned','mb1',0.1,(t,l,s)=>{dim(.08);});
B('and some districts lost water.','bo2',0.1,(t,l,s)=>{dim(.08);});
B('Around Moscow, three major airports','sa2',0.1,(t,l,s)=>{dim(.08);});
B('had to restrict','sa1',0.1,(t,l,s)=>{dim(.08);});
B('The guns are supposed to stop','ck1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('24 DEC · 00:01 MOSCOW · 21:01 GMT · 4:01 PM NEW YORK',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('minute past midnight','ck2',0.1,(t,l,s)=>{dim(.08);});
B('on december twenty','ck3',0.1,(t,l,s)=>{dim(.08);});
S('That is twenty-one oh-one GMT,',[-15,50,3.0,3.2],(t,l,s)=>{pin9(P9.mos,'MOSCOW 00:01',t,s.t0+.1,RUC,{dy:-56});pin9(P9.lon,'LONDON 21:01',t,s.t0+.6,YL,{dy:-56});pin9(P9.nyc,'NEW YORK 4:01 PM',t,s.t0+2.4,NB,{dy:-56});bigLbl('TRUCE START TIME',[-28,20],t,s.t0+.8,{size:92});bottomTag('FIRST TRUCE · 24 DEC 2026, MOSCOW TIME',t,s.t0+.8);});
B('Both sides promised to hold.','pu2',0.1,(t,l,s)=>{dim(.08);});
B('So why did both sides hit so hard','zp11',0.1,(t,l,s)=>{dim(.08);});
B('hard on the','zp10',0.1,(t,l,s)=>{dim(.08);});
B('And what does the last truce','ea3',0.1,(t,l,s)=>{dim(.08);});
B('Start in Kyiv.','nc1',0.1,(t,l,s)=>{dim(.08);tag('1 · WHAT HIT UKRAINE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Late on December twenty-second,','nd1',0.1,(t,l,s)=>{dim(.08);});
B('warned that the capital was under','nc5',0.1,(t,l,s)=>{dim(.08);});
B('ballistic missile attack','nc2',0.1,(t,l,s)=>{dim(.08);});
B('More blasts were heard.','na2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('ORIGINAL SOUND',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('Police say two men were killed','da3',0.1,(t,l,s)=>{dim(.08);});
B('twenty people were','da5',0.1,(t,l,s)=>{dim(.08);});
B('One of the wounded was','da7',0.1,(t,l,s)=>{dim(.08);});
B('A school was hit,','ma10',0.1,(t,l,s)=>{dim(.08);});
B('and part of a five-story apartment','ma8',0.1,(t,l,s)=>{dim(.08);});
B('building collapsed one','ma5',0.1,(t,l,s)=>{dim(.08);});
B('One couple in the city told','ma1',0.1,(t,l,s)=>{dim(.08);});
B('that the blast blew in their windows','da4',0.1,(t,l,s)=>{dim(.08);});
B('while their granddaughter','da2',0.1,(t,l,s)=>{dim(.08);});
B('A curtain caught most of the glass.','ma4',0.1,(t,l,s)=>{dim(.08);});
B('The grandmother had one question:','mc4',0.1,(t,l,s)=>{dim(.08);});
B('will this finally','mc5',0.1,(t,l,s)=>{dim(.08);});
B('By early Wednesday, the power was out','bo1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('POWER OUT FOR MORE THAN 300,000 CUSTOMERS',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('than three hundred','bo3',0.1,(t,l,s)=>{dim(.08);});
B('according to local','me2',0.1,(t,l,s)=>{dim(.08);});
B('Water was cut or running weak','me4',0.1,(t,l,s)=>{dim(.08);});
B('in parts of','mg3',0.1,(t,l,s)=>{dim(.08);});
B('Then, shortly before nine in the morning,','mf2',0.1,(t,l,s)=>{dim(.08);});
B('the missiles came back.','me3',0.1,(t,l,s)=>{dim(.08);});
B('This time, Klitschko said,','oa3',0.1,(t,l,s)=>{dim(.08);});
B('target appeared to','oa7',0.1,(t,l,s)=>{dim(.08);});
S('Early information pointed to',[30.55,50.48,11.0,11.5],(t,l,s)=>{ping(P9.nbr,t,s.t0+.3,RUC,90);pin9(P9.nbr,'NORTHERN BRIDGE',t,s.t0+.4,RUC,{dy:-60});pin9(P9.kyv,'CITY CENTRE',t,s.t0+1.4,'#ffffff',{dy:56});bottomTag('REPORTED TARGET · MAYOR KLITSCHKO, PRELIMINARY',t,s.t0+1.0);});
B('one of the main links between','oa2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('NORTHERN BRIDGE, BEFORE THE WAR',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('Local officials say people near it','ts1',0.1,(t,l,s)=>{dim(.08);});
B('During the alert, police closed','tu2',0.1,(t,l,s)=>{dim(.08);});
B('bridge in kyiv','tu1',0.1,(t,l,s)=>{dim(.08);});
B('How much damage the bridge itself','oa6',0.1,(t,l,s)=>{dim(.08);chip('BRIDGE DAMAGE NOT CONFIRMED',0,330,t,s.t0+0.4,C.amber);});
B('has not been','oa4',0.1,(t,l,s)=>{dim(.08);});
S('But the deadliest place that night was not Kyiv.',[33.2,49.0,5.8,6.4],(t,l,s)=>{ua(t,s.t0,{fa:.35});ping(P9.kyv,t,s.t0+.2,RUC,50);pin9(P9.kyv,'KYIV · 2 KILLED',t,s.t0+.3,'#ffffff',{dy:-56});ping(P9.zap,t,s.t0+2.6,RUC,90);bm(P9.zap,t,s.t0+2.6);pin9(P9.zap,'ZAPORIZHZHIA · 9 KILLED',t,s.t0+2.8,RUC,{dy:56});bottomTag('LOCAL AUTHORITIES · AS OF 23 DEC 2026',t,s.t0+1.2);},{sx:[[0,'whoosh_long',-20]]});
B('One barrage there lasted three hours','zp8',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('A THREE-HOUR BARRAGE',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('and damaged a Red Cross building.','zq3',0.1,(t,l,s)=>{dim(.08);});
B('By morning, local authorities counted','zt1',0.1,(t,l,s)=>{dim(.08);});
B('counted nine dead','zt2',0.1,(t,l,s)=>{dim(.08);});
B('The regional governor says his region','zp4',0.1,(t,l,s)=>{dim(.08);});
B('more than five thousand times','zr1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('GOVERNOR: 5,000+ ATTACKS IN ONE WEEK',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('in the past','zr2',0.1,(t,l,s)=>{dim(.08);});
S('In the Dnipropetrovsk region, artillery and drones',[34.8,48.1,7.2,7.6],(t,l,s)=>{ua(t,s.t0,{fa:.3});pin9(P9.dni,'DNIPRO',t,s.t0+.2,'#ffffff',{dy:-52});ping(P9.syk,t,s.t0+.6,RUC,60);pin9(P9.syk,'NEAR SYNELNYKOVE · 2',t,s.t0+.7,RUC,{dy:56});ping(P9.nik,t,s.t0+1.4,RUC,60);pin9(P9.nik,'NEAR NIKOPOL · 1',t,s.t0+1.5,RUC,{dy:56});bottomTag('KILLED BY ARTILLERY AND DRONES · REGIONAL GOVERNOR',t,s.t0+1.2);});
B('Russia\'s Defense Ministry describes','kw1',0.1,(t,l,s)=>{dim(.08);});
B('same night differently','kw3',0.1,(t,l,s)=>{dim(.08);});
B('It says it struck missile and drone','kx3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('RUSSIAN DEFENCE MINISTRY VERSION',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('factories energy sites','kx2',0.1,(t,l,s)=>{dim(.08);});
B('used by ukraine\'s','kx4',0.1,(t,l,s)=>{dim(.08);});
B('Both countries deny targeting','zt3',0.1,(t,l,s)=>{dim(.08);});
B('Zelenskyy\'s answer was aimed at','yc3',0.1,(t,l,s)=>{dim(.08);});
B('at ukraine\'s partners','yc4',0.1,(t,l,s)=>{dim(.08);});
B('These attacks, he wrote,','yb1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('ZELENSKYY: "MUST NOT BE IGNORED"',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('ignored or met','yb2',0.1,(t,l,s)=>{dim(.08);});
B('Now look at that bridge again,','oa5',0.1,(t,l,s)=>{dim(.08);tag('2 · WHY THE BRIDGES',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('it was not','oa1',0.1,(t,l,s)=>{dim(.08);});
S('The Institute for the Study of War says Russia has struck',[32.8,48.7,5.9,6.2],(t,l,s)=>{ua(t,s.t0,{fa:.3});neon(DNR,t,s.t0+.2,1.6,'#37b6ff',{w:8});[[P9.kyv,'KYIV',-56],[P9.chk,'CHERKASY',-56],[P9.dni,'DNIPRO',-56],[P9.zap,'ZAPORIZHZHIA',56],[P9.khe,'KHERSON',56]].forEach((p,i)=>pin9(p[0],p[1],t,s.t0+1.2+i*.6,RUC,{dy:p[2]}));bottomTag('BRIDGES STRUCK SINCE OCTOBER 2026 · ISW',t,s.t0+1.2);});
S('The Dnipro cuts Ukraine in two.',[32.6,49.0,5.7,6.1],(t,l,s)=>{ua(t,s.t0,{fa:.35});neon(DNR,t,s.t0+.2,1.8,'#37b6ff',{w:11});bigLbl('WEST',[29.4,49.2],t,s.t0+1.4,{size:92});bigLbl('EAST',[36.6,49.6],t,s.t0+1.8,{size:92});bottomTag('THE DNIPRO RIVER',t,s.t0+1.0);});
B('troops, fuel, food, ambulances.','tu3',0.1,(t,l,s)=>{dim(.08);});
B('On December twenty-second, another','kb1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('KREMENCHUK, 22 DEC 2026',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('was hit in','ob1',0.1,(t,l,s)=>{dim(.08);});
B('and traffic stopped for a time.','kc3',0.1,(t,l,s)=>{dim(.08);});
S('Ukrainian media count at least six Dnipro bridges',[33.0,49.0,5.9,6.3],(t,l,s)=>{ua(t,s.t0,{fa:.3});neon(DNR,t,s.t0,.6,'#37b6ff',{w:8});[[P9.kyv,'KYIV',-56],[P9.krm,'KREMENCHUK',-56],[P9.zap,'ZAPORIZHZHIA',56]].forEach((p,i)=>{bm(p[0],t,s.t0+.5+i*.7);pin9(p[0],p[1],t,s.t0+.6+i*.7,RUC,{dy:p[2]});});bigLbl('6 BRIDGES',[37.6,52.2],t,s.t0+2.4,{size:92});bottomTag('ATTACKED 10–22 DEC 2026 · EUROMAIDAN PRESS COUNT',t,s.t0+1.2);});
B('The institute\'s reading is simple.','kc1',0.1,(t,l,s)=>{dim(.08);});
B('Russia cannot fully destroy','ob2',0.1,(t,l,s)=>{dim(.08);});
B('But it can keep them broken,','zp6',0.1,(t,l,s)=>{dim(.08);});
B('traffic and make','ob3',0.1,(t,l,s)=>{dim(.08);});
B('Zelenskyy says that in Zaporizhzhia,','zp14',0.1,(t,l,s)=>{dim(.08);});
B('moscow wants to','zp12',0.1,(t,l,s)=>{dim(.08);});
B('And this is where the clock matters.','ob4',0.1,(t,l,s)=>{dim(.08);});
B('the truce lasts','zs4',0.1,(t,l,s)=>{dim(.08);});
B('A damaged bridge or power station','zp9',0.1,(t,l,s)=>{dim(.08);});
B('take weeks to','zp7',0.1,(t,l,s)=>{dim(.08);});
B('Whatever breaks in the final hours','zs3',0.1,(t,l,s)=>{dim(.08);});
B('broken through the','zs1',0.1,(t,l,s)=>{dim(.08);});
B('There is another problem.','nc6',0.1,(t,l,s)=>{dim(.08);});
B('the hardest ones','nc4',0.1,(t,l,s)=>{dim(.08);});
B('Ukrainian media report that in October,','pg1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('OCTOBER: ABOUT 11 OF 150 SHOT DOWN · EUROMAIDAN PRESS',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('ukraine shot down','pg4',0.1,(t,l,s)=>{dim(.08);});
B('roughly one hundred','nd2',0.1,(t,l,s)=>{dim(.08);});
B('The Patriot missiles that can stop','pa1',0.1,(t,l,s)=>{dim(.08);});
B('them are running','pa2',0.1,(t,l,s)=>{dim(.08);});
B('If you want to know whether','nb4',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('SUBSCRIBE TO NORTHBOUND',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('subscribe we\'ll cover','nb3',0.1,(t,l,s)=>{dim(.08);});
B('Now cross the border,','mv6',0.1,(t,l,s)=>{dim(.08);tag('3 · THE NIGHT OVER MOSCOW',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('had a long','mv5',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s Defense Ministry says it shot','pz1',0.1,(t,l,s)=>{dim(.08);});
B('fifty two ukrainian','pz2',0.1,(t,l,s)=>{dim(.08);});
S('over eighteen regions and occupied Crimea.',[36.0,51.5,4.5,4.8],(t,l,s)=>{ru(t,s.t0,{fa:.35});[P9.bgd,P9.bry,P9.kur,P9.klg,P9.tul,P9.orl,P9.vrn,P9.sml,P9.rzn,P9.tve,P9.yar,P9.mos,P9.sim,P9.ros].forEach((p,i)=>ping(p,t,s.t0+.1+i*.12,YL,34));pin9(P9.mos,'MOSCOW',t,s.t0+.6,RUC,{dy:-56});pin9(P9.sim,'CRIMEA',t,s.t0+1.0,YL,{dy:56});bottomTag('RUSSIAN DEFENCE MINISTRY CLAIM · 23 DEC 2026',t,s.t0+.6);});
S('Moscow\'s mayor, Sergei Sobyanin,',[37.2,55.4,6.6,7.0],(t,l,s)=>{[[[35.2,53.6],[36.6,54.8],P9.mos],[[37.4,53.2],[37.5,54.5],P9.mos],[[39.6,53.6],[38.6,54.9],P9.mos]].forEach((r,i)=>neon(r,t,s.t0+.3+i*.4,1.4,YL,{w:6}));pin9(P9.mos,'MOSCOW',t,s.t0+.4,RUC,{dy:-56});bigLbl('581 TOWARD MOSCOW',[37.2,57.3],t,s.t0+2.0,{size:88});bottomTag('MAYOR SERGEI SOBYANIN · NOT INDEPENDENTLY VERIFIED',t,s.t0+1.2);});
B('He says ninety-four were brought down','mv3',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('SOBYANIN: 94 SHOT DOWN ON THE APPROACH',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('on the approach','mv4',0.1,(t,l,s)=>{dim(.08);});
B('Be careful with those numbers.','mo4',0.1,(t,l,s)=>{dim(.08);chip('NOT INDEPENDENTLY VERIFIED',0,330,t,s.t0+0.4,C.amber);});
B('from russian officials','mo3',0.1,(t,l,s)=>{dim(.08);});
B('has verified them','mo5',0.1,(t,l,s)=>{dim(.08);});
B('A huge interception count also','mw5',0.1,(t,l,s)=>{dim(.08);});
B('public that the','mw3',0.1,(t,l,s)=>{dim(.08);});
B('But some things are harder to hide.','sa3',0.1,(t,l,s)=>{dim(.08);});
S('Flights were restricted at three of',[37.6,55.72,7.35,7.6],(t,l,s)=>{[[P9.svo,'SHEREMETYEVO',-56],[P9.vko,'VNUKOVO',-56],[P9.dme,'DOMODEDOVO',56]].forEach((p,i)=>{ping(p[0],t,s.t0+.8+i*.9,RUC,64);pin9(p[0],p[1],t,s.t0+.9+i*.9,RUC,{dy:p[2]});});bottomTag('FLIGHTS ONLY BY COORDINATION · 23 DEC 2026',t,s.t0+1.4);},{sx:[[0,'whoosh_long',-20]]});
S('North of the capital, the governor',[38.7,56.7,7.4,7.8],(t,l,s)=>{neon([P9.mos,P9.spa,P9.per,P9.yar],t,s.t0+.4,1.6,RUC,{w:9});pin9(P9.mos,'MOSCOW',t,s.t0+.2,'#ffffff',{dy:-52});pin9(P9.yar,'YAROSLAVL',t,s.t0+1.2,YL,{dy:-56});bigLbl('M8 HIGHWAY',[40.2,56.3],t,s.t0+1.8,{size:84});bottomTag('PART OF THE ROAD CLOSED FOR A TIME · REGIONAL GOVERNOR',t,s.t0+1.4);});
S('In the Belgorod and Bryansk regions,',[35.6,51.9,6.4,6.8],(t,l,s)=>{ru(t,s.t0,{fa:.3});ua(t,s.t0,{fa:.3});ping(P9.bgd,t,s.t0+.3,RUC,70);pin9(P9.bgd,'BELGOROD',t,s.t0+.4,RUC,{dy:-56});ping(P9.bry,t,s.t0+1.0,RUC,70);pin9(P9.bry,'BRYANSK',t,s.t0+1.1,RUC,{dy:-56});bigLbl('19 INJURED',[39.2,52.3],t,s.t0+1.9,{size:92});bottomTag('REPORTED BY RUSSIAN OFFICIALS',t,s.t0+1.2);});
B('So we can\'t confirm eight hundred','dn2',0.1,(t,l,s)=>{dim(.08);});
B('hundred fifty two','sc1',0.1,(t,l,s)=>{dim(.08);});
B('We can say that Moscow\'s own officials','dm1',0.1,(t,l,s)=>{dim(.08);});
B('described a night','dm4',0.1,(t,l,s)=>{dim(.08);});
B('disrupt the capital','dm5',0.1,(t,l,s)=>{dim(.08);});
B('That is a big part of what','lb3',0.1,(t,l,s)=>{dim(.08);});
B('One drone rarely changes a war.','ld2',0.1,(t,l,s)=>{dim(.08);});
B('a war hundreds','lb1',0.1,(t,l,s)=>{dim(.08);});
B('Hundreds of them force Russia','lc5',0.1,(t,l,s)=>{dim(.08);});
B('keep air defenses close to the capital,','py3',0.1,(t,l,s)=>{dim(.08);});
B('and explain to passengers why','dn1',0.1,(t,l,s)=>{dim(.08);});
B('flight is not','dn3',0.1,(t,l,s)=>{dim(.08);});
B('And drones are no longer','lc3',0.1,(t,l,s)=>{dim(.08);});
B('only long reach','lc6',0.1,(t,l,s)=>{dim(.08);});
B('One day earlier, Kyiv showed','ft1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('FP-7 STRIKE · OCCUPIED KHERSON REGION',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('fp-7 ballistic missile','ft3',0.1,(t,l,s)=>{dim(.08);});
B('position in occupied','ft4',0.1,(t,l,s)=>{dim(.08);});
B('The Institute for the Study of War calls it','fv4',0.1,(t,l,s)=>{dim(.08);});
B('first successful strike','fv1',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine built that missile at home.','fw3',0.1,(t,l,s)=>{dim(.08);});
B('Moscow has to plan for it now,','kn2',0.1,(t,l,s)=>{dim(.08);});
B('truce or no','kn1',0.1,(t,l,s)=>{dim(.08);});
B('So what exactly did they agree to?','ka1',0.1,(t,l,s)=>{dim(.08);tag('4 · WHAT THE TRUCE SAYS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('Not one long ceasefire.',[31.5,49.0,4.9,5.2],(t,l,s)=>{ua(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.2});if(t>s.t0+3.7)bigLbl('① 24–26 DEC',[31.5,51.5],t,s.t0+3.7,{size:88});if(t>s.t0+7.6)bigLbl('② 31 DEC – 2 JAN',[31.5,49.4],t,s.t0+7.6,{size:88});if(t>s.t0+9.2)bigLbl('③ 6–8 JAN',[31.5,47.2],t,s.t0+9.2,{size:88});bottomTag('THREE TRUCES · 48 HOURS EACH',t,s.t0+1.6);},{sx:[[0,'whoosh_long',-20]]});
B('the third covers orthodox christmas','pu3',0.1,(t,l,s)=>{dim(.08);});
B('january sixth to','pu1',0.1,(t,l,s)=>{dim(.08);});
B('The United States helped to arrange them.','cp2',0.1,(t,l,s)=>{dim(.08);});
B('Zelenskyy wanted a single unbroken pause','yc5',0.1,(t,l,s)=>{dim(.08);});
B('pause until january','yc2',0.1,(t,l,s)=>{dim(.08);});
B('France\'s president also called','mx1',0.1,(t,l,s)=>{dim(.08);});
B('one continuous truce','mx2',0.1,(t,l,s)=>{dim(.08);});
B('The Kremlin is still counting three.','ka2',0.1,(t,l,s)=>{dim(.08);});
B('In between, the war can start again.','lb2',0.1,(t,l,s)=>{dim(.08);});
B('Even the strikes on the Crimean Bridge','cy1',0.1,(t,l,s)=>{dim(.08);});
B('did not change the plan.','xb2',0.1,(t,l,s)=>{dim(.08);});
B('Kremlin spokesman Dmitry Peskov said the','kw2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('PESKOV: "THE CEASEFIRE HAS BEEN CONFIRMED"',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('confirmed and there','kw5',0.1,(t,l,s)=>{dim(.08);});
S('He also said the truce covers the Black Sea,',[33.5,44.6,5.6,5.9],(t,l,s)=>{ua(t,s.t0,{fa:.3});ru(t,s.t0,{fa:.3});bigLbl('BLACK SEA',[33.6,43.2],t,s.t0+.5,{size:110});pin9(P9.ode,'ODESA',t,s.t0+1.0,YL,{dy:-52});pin9(P9.krb,'CRIMEAN BRIDGE',t,s.t0+1.4,RUC,{dy:-56});if(t>s.t0+3.2)bigLbl('ONLY IF UKRAINE HOLDS FIRE THERE',[33.6,41.9],t,s.t0+3.2,{size:64});bottomTag('KREMLIN SPOKESMAN DMITRY PESKOV',t,s.t0+1.4);});
B('And there is a warning attached.','kx1',0.1,(t,l,s)=>{dim(.08);});
B('defense ministry says','zn2',0.1,(t,l,s)=>{dim(.08);});
B('will get what it calls','zn1',0.1,(t,l,s)=>{dim(.08);});
B('Zelenskyy says Ukraine will also','zn4',0.1,(t,l,s)=>{dim(.08);});
B('answer in kind','zn5',0.1,(t,l,s)=>{dim(.08);});
B('Now the weak point.','kn3',0.1,(t,l,s)=>{dim(.08);});
B('None of the announcements we checked','ed6',0.1,(t,l,s)=>{dim(.08);chip('NO INDEPENDENT MONITOR NAMED',0,330,t,s.t0+0.4,C.amber);});
B('independent monitor if','ed5',0.1,(t,l,s)=>{dim(.08);});
B('If a drone crosses the line at midnight,','yc1',0.1,(t,l,s)=>{dim(.08);});
B('decides which side','yc6',0.1,(t,l,s)=>{dim(.08);});
B('We have seen how that goes.','eb2',0.1,(t,l,s)=>{dim(.08);});
B('In April, the Kremlin declared','ea1',0.1,(t,l,s)=>{dim(.08);});
B('hour truce for','ea5',0.1,(t,l,s)=>{dim(.08);});
B('ukraine agreed to','ea8',0.1,(t,l,s)=>{dim(.08);});
S('Ukraine counted seven thousand six hundred ninety-six',[33.5,49.2,4.9,5.2],(t,l,s)=>{ua(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.3});bigLbl('UKRAINE COUNTS 7,696',[32.5,51.0],t,s.t0+.8,{size:88});if(t>s.t0+5.4)bigLbl('RUSSIA COUNTS 1,971',[32.5,48.2],t,s.t0+5.4,{size:88});bottomTag('EASTER TRUCE, 11–12 APR 2026 · EACH SIDE COUNTS THE OTHER\'S VIOLATIONS',t,s.t0+1.4);});
B('ones but here is the','eb3',0.1,(t,l,s)=>{dim(.08);});
B('But here is the part most people forget.','ea2',0.1,(t,l,s)=>{dim(.08);});
B('On Easter morning, Ukraine\'s own military','ea6',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('EASTER MORNING, 12 APR 2026 · UKRAINE\'S GENERAL STAFF',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('there had been','ea4',0.1,(t,l,s)=>{dim(.08);});
B('bombs and no','ea7',0.1,(t,l,s)=>{dim(.08);});
B('The front line never went quiet.','eb5',0.1,(t,l,s)=>{dim(.08);});
B('The sky over the cities almost did.','eb3',0.1,(t,l,s)=>{dim(.08);});
B('almost did that','eb5',0.1,(t,l,s)=>{dim(.08);});
B('That is the real test this time.','me1',0.1,(t,l,s)=>{dim(.08);});
B('not perfect silence','me6',0.1,(t,l,s)=>{dim(.08);});
B('Whether families in Kyiv,','mg2',0.1,(t,l,s)=>{dim(.08);});
B('belgorod get two','mg1',0.1,(t,l,s)=>{dim(.08);});
B('missiles and drones','mg3',0.1,(t,l,s)=>{dim(.08);});
B('Behind this truce sits a much bigger','ku1',0.1,(t,l,s)=>{dim(.08);tag('5 · WHO PROTECTS UKRAINE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('bigger argument this','ku5',0.1,(t,l,s)=>{dim(.08);});
B('This week, President Trump\'s envoy,','ku2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('WRITTEN STATEMENT TO POLITICO · ARCHIVE VIDEO',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('kushner told politico','ku6',0.1,(t,l,s)=>{dim(.08);});
B('that Washington cannot decide on','cp1',0.1,(t,l,s)=>{dim(.08);});
B('security guarantee for','cp3',0.1,(t,l,s)=>{dim(.08);});
B('First, he said, it must understand','ku4',0.1,(t,l,s)=>{dim(.08);});
B('what europe and','ku3',0.1,(t,l,s)=>{dim(.08);});
B('and what can be arranged with Russia.','ka3',0.1,(t,l,s)=>{dim(.08);});
S('In plain words, the American promise',[-12,50,3.1,3.3],(t,l,s)=>{ua(t,s.t0,{fa:.4});pin9(P9.was,'WASHINGTON',t,s.t0+.3,NB,{dy:-56});neon([P9.was,[-30,60],P9.mos],t,s.t0+.8,1.8,RUC,{w:6});pin9(P9.mos,'MOSCOW',t,s.t0+2.4,RUC,{dy:-56});if(t>s.t0+3.4)neon([P9.mos,P9.kyv],t,s.t0+3.4,.9,YL,{w:6});pin9(P9.kyv,'KYIV',t,s.t0+4.0,YL,{dy:56});bottomTag('THE US GUARANTEE NOW DEPENDS PARTLY ON A DEAL WITH RUSSIA',t,s.t0+1.4);});
B('And that is the government whose','ma6',0.1,(t,l,s)=>{dim(.08);});
B('kyiv hours before','ma11',0.1,(t,l,s)=>{dim(.08);});
B('Europe pushed back.','ee2',0.1,(t,l,s)=>{dim(.08);});
S('Sweden\'s minister for European affairs,',[17,57.5,4.4,4.7],(t,l,s)=>{pin9(P9.sto,'ANNA TENJE · SWEDEN',t,s.t0+.3,NB,{dy:-56});pin9(P9.brx,'BRUSSELS',t,s.t0+.8,YL,{dy:56});pin9(P9.mos,'MOSCOW',t,s.t0+1.2,RUC,{dy:-56});bottomTag('SPEAKING TO POLITICO · 21 DEC 2026',t,s.t0+1.2);});
B('"Russia should not dictate anything','ed1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('"RUSSIA SHOULD NOT DICTATE ANYTHING FOR US AT ALL"',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('for us at','ed2',0.1,(t,l,s)=>{dim(.08);});
B('Other European officials said','ee6',0.1,(t,l,s)=>{dim(.08);});
B('first and the','ee5',0.1,(t,l,s)=>{dim(.08);});
B('come after that','ee1',0.1,(t,l,s)=>{dim(.08);});
B('Now see it from both capitals.','mw8',0.1,(t,l,s)=>{dim(.08);});
S('In Moscow, a split between Washington',[-12,51,3.0,3.2],(t,l,s)=>{ru(t,s.t0,{fa:.35});pin9(P9.was,'WASHINGTON',t,s.t0+.3,NB,{dy:-56});pin9(P9.brx,'EUROPE',t,s.t0+.7,YL,{dy:56});neon([P9.was,[-35,56],P9.brx],t,s.t0+.8,1.4,GR,{w:5,dash:[14,12]});pin9(P9.mos,'MOSCOW WAITS',t,s.t0+2.4,RUC,{dy:-56});bottomTag('HOW THE KREMLIN MAY READ THE SPLIT',t,s.t0+1.2);});
B('In Kyiv, it is a reason to prove','fw4',0.1,(t,l,s)=>{dim(.08);});
B('can strike back','fw6',0.1,(t,l,s)=>{dim(.08);});
B('That may be the best explanation','yb3',0.1,(t,l,s)=>{dim(.08);});
B('for those final','lb4',0.1,(t,l,s)=>{dim(.08);});
B('Neither side wanted to walk into','fw1',0.1,(t,l,s)=>{dim(.08);});
B('pause looking weak','fw5',0.1,(t,l,s)=>{dim(.08);});
B('There is one sign that talks','po1',0.1,(t,l,s)=>{dim(.08);});
B('still produce something','po4',0.1,(t,l,s)=>{dim(.08);});
B('Earlier this month, more than two','po9',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('MORE THAN 2,000 PRISONERS HOME IN DECEMBER',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('of war went','po8',0.1,(t,l,s)=>{dim(.08);});
B('Zelenskyy says he expects seven hundred','po7',0.1,(t,l,s)=>{dim(.08);});
B('more ukrainians to','po6',0.1,(t,l,s)=>{dim(.08);});
B('So over the next two days,','me5',0.1,(t,l,s)=>{dim(.08);tag('6 · WHAT TO WATCH',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('the loudest claims','me7',0.1,(t,l,s)=>{dim(.08);});
B('three things first','mc3',0.1,(t,l,s)=>{dim(.08);});
B('First, the sky over Kyiv','mf1',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('1 · THE SKY OVER KYIV AND ZAPORIZHZHIA',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('If there are no missiles,','mc1',0.1,(t,l,s)=>{dim(.08);});
B('is doing something','mc2',0.1,(t,l,s)=>{dim(.08);});
B('Second, Moscow\'s airports.','dm2',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('2 · MOSCOW\'S AIRPORTS',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('If flights run normally,','dn4',0.1,(t,l,s)=>{dim(.08);});
B('have stopped too','sc2',0.1,(t,l,s)=>{dim(.08);});
B('Third, the first accusation.','zn6',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('3 · THE FIRST ACCUSATION',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('will say the','zn3',0.1,(t,l,s)=>{dim(.08);});
B('Watch whether the answer is','yb3',0.1,(t,l,s)=>{dim(.08);});
B('or a missile.','fv2',0.1,(t,l,s)=>{dim(.08);});
B('So here is the question.','ma7',0.1,(t,l,s)=>{dim(.08);});
B('breaks who should','ma3',0.1,(t,l,s)=>{dim(.08);});
B('Washington, or Europe?','cp4',0.1,(t,l,s)=>{dim(.08);if(t>s.t0+.5)tagLbl('WASHINGTON OR EUROPE? COMMENT BELOW',W/2,H-150,YL,A(t,s.t0+.5,.3));});
B('tell us in','ec1',0.1,(t,l,s)=>{dim(.08);});
B('A ceasefire is not proved by a promise.','zp15',0.1,(t,l,s)=>{dim(.08);});
B('proved by a','zp5',0.1,(t,l,s)=>{dim(.08);});
B('It is proved by who is still firing','zp12',0.1,(t,l,s)=>{dim(.08);});
B('midnight this is','zp10',0.1,(t,l,s)=>{dim(.08);});
