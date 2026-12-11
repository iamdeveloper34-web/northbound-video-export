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
const FL9={'643':'flag_ru','616':'flag_pl','440':'flag_lt','428':'flag_lv','233':'flag_ee','112':'flag_by','826':'flag_gb','250':'flag_fr','276':'flag_de','752':'flag_se','642':'flag_ro','040':'flag_at','840':'flag_us','246':'flag_fi','804':'flag_ua','703':'flag_sk','203':'flag_cz','191':'flag_hr','705':'flag_si','348':'flag_hu','100':'flag_bg','208':'flag_dk'};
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
// ======================= NB22 MAPS =======================
const NB='#3d8bff',RUC='#ff2a1f';
Object.assign(P9,{tag:[38.90,47.22],ros:[39.72,47.23],kyiv:[30.52,50.45],cher:[31.29,51.50],vie:[16.37,48.21],don:[37.80,48.00],zap:[35.14,47.84],odesa:[30.73,46.48],mali:[-2.0,17.5],kerch:[36.47,45.35]});
(function(){const r=byId['643'],u=byId['804'];if(!r||!u||r._cf)return;const isC=p=>{let x=0,y=0;p[0].forEach(q=>{x+=q[0];y+=q[1];});x/=p[0].length;y/=p[0].length;return x>32.3&&x<36.8&&y>44.2&&y<46.3;};const RP=r.geometry.type==='Polygon'?[r.geometry.coordinates]:r.geometry.coordinates;const cr=RP.filter(isC);if(!cr.length)return;byId['643']={...r,_cf:1,geometry:{type:'MultiPolygon',coordinates:RP.filter(p=>!isC(p))}};const UP=u.geometry.type==='Polygon'?[u.geometry.coordinates]:u.geometry.coordinates;byId['804']={...u,geometry:{type:'MultiPolygon',coordinates:UP.concat(cr)}};})();
// rough illustrative launch areas in Ukraine-held territory
const LA=[[35.6,48.6],[36.2,49.3],[34.8,48.1]];
function ua(t,t0,o={}){liftId('804',t,t0,'#ffd500',{h:8,fa:o.fa??.6,lw:3});}
function ru(t,t0,o={}){liftId('643',t,t0,RUC,{h:10,fa:o.fa??.55,lw:3});}
function strike(t,t0,to,o={}){(o.from||LA).forEach((f,i)=>{neon([f,[(f[0]+to[0])/2,(f[1]+to[1])/2+.35],to],t,t0+i*.25,1.3,'#ffd23c',{w:5});});if(t>t0+1.6){const [x,y]=pr(to);boom(x,y,t,t0+1.6);}}
const X=(t,l,s)=>{dim(0);};
// ---- HOOK ----
// ---- PART 1: THE FACTORY ----
// ---- PART 1b: THREE STRIKES BEFORE ----
// ---- PART 2: THE COST ----
// ---- PART 3: PUTIN'S ANSWER ----
// ---- CLOSE ----

Object.assign(V,{tm3:['foot/nb22/tm3.mp4','Taganrog, 10 Dec 2026 · Astra (Telegram)'],mo6:['foot/nb22/mo6.mp4','Molniya-2 drones · Russian Ministry of Defence'],hn3:['foot/nb22/hn3.mp4','Fixed-wing drone training, Germany, 2026 (illustrative) · U.S. Army / DVIDS'],mo1:['foot/nb22/mo1.mp4','Molniya-2 drones · Russian Ministry of Defence'],mo3:['foot/nb22/mo3.mp4','Molniya-2 drones · Russian Ministry of Defence'],tm1:['foot/nb22/tm1.mp4','Taganrog, 11 Dec 2026 · Supernova+ (Telegram)'],tm6:['foot/nb22/tm6.mp4','Plant territory, 11 Dec 2026 · Exilenova+ (Telegram)'],nd2:['foot/nb22/nd2.mp4','Night drone launch, 28 Nov 2026 · Unmanned Systems Forces of Ukraine'],ad3:['foot/nb22/ad3.mp4','MANPADS vs Geran drone, 11 Dec 2026 · Ukrainian Ground Forces'],ad4:['foot/nb22/ad4.mp4','MANPADS vs Geran drone, 11 Dec 2026 · Ukrainian Ground Forces'],ad2:['foot/nb22/ad2.mp4','Anti-drone fire group, 10 Dec 2026 · State Border Guard Service of Ukraine'],pu1:['foot/nb22/pu1.mp4','Year-end press conference, 10 Dec 2026 · kremlin.ru'],lt1:['foot/nb22/lt1.mp4','Lithuanian Riflemen\'s Union exercise, 2026 · DVIDS'],tm4:['foot/nb22/tm4.mp4','Across from the plant, 9 Dec 2026 · Astra (Telegram)'],pu8:['foot/nb22/pu8.mp4','Year-end press conference, 10 Dec 2026 · kremlin.ru'],mo4:['foot/nb22/mo4.mp4','Molniya-2 drones · Russian Ministry of Defence'],mo8:['foot/nb22/mo8.mp4','Molniya-2 drones · Russian Ministry of Defence'],tm2:['foot/nb22/tm2.mp4','Taganrog, 11 Dec 2026 · Supernova+ (Telegram)'],tm5:['foot/nb22/tm5.mp4','Across from the plant, 9 Dec 2026 · Astra (Telegram)'],cn1:['foot/nb22/cn1.mp4','Drone training, Latvia, 2026 (illustrative) · DVIDS'],sb1:['foot/nb22/sb1.mp4','Drone training, Poland, 2026 (illustrative) · U.S. Army / DVIDS'],mo2:['foot/nb22/mo2.mp4','Molniya-2 drones · Russian Ministry of Defence'],hn1:['foot/nb22/hn1.mp4','Fixed-wing drone training, Germany, 2026 (illustrative) · U.S. Army / DVIDS'],hn4:['foot/nb22/hn4.mp4','Fixed-wing drone training, Germany, 2026 (illustrative) · U.S. Army / DVIDS'],mo7:['foot/nb22/mo7.mp4','Molniya-2 drones · Russian Ministry of Defence'],sb2:['foot/nb22/sb2.mp4','Drone training, Poland, 2026 (illustrative) · U.S. Army / DVIDS'],hn8:['foot/nb22/hn8.mp4','Fixed-wing drone training, Germany, 2026 (illustrative) · U.S. Army / DVIDS'],mo5:['foot/nb22/mo5.mp4','Molniya-2 drones · Russian Ministry of Defence'],lt5:['foot/nb22/lt5.mp4','Lithuanian Riflemen\'s Union exercise, 2026 · DVIDS'],sb3:['foot/nb22/sb3.mp4','Drone training, Poland, 2026 (illustrative) · U.S. Army / DVIDS'],lt3:['foot/nb22/lt3.mp4','Lithuanian Riflemen\'s Union exercise, 2026 · DVIDS'],cn5:['foot/nb22/cn5.mp4','Drone training, Latvia, 2026 (illustrative) · DVIDS'],hn5:['foot/nb22/hn5.mp4','Fixed-wing drone training, Germany, 2026 (illustrative) · U.S. Army / DVIDS'],cu5:['foot/nb22/cu5.mp4','Counter-drone course, Poland (illustrative) · DVIDS'],lt2:['foot/nb22/lt2.mp4','Lithuanian Riflemen\'s Union exercise, 2026 · DVIDS'],hn2:['foot/nb22/hn2.mp4','Fixed-wing drone training, Germany, 2026 (illustrative) · U.S. Army / DVIDS'],sb6:['foot/nb22/sb6.mp4','Drone training, Poland, 2026 (illustrative) · U.S. Army / DVIDS'],nl1:['foot/nb22/nl1.mp4','Long Neptune night launch, Nov 2025 · Office of the President of Ukraine'],ft1:['foot/nb22/ft1.mp4','Allied drone tests, Project Flytrap 5.0, 2026 (illustrative) · DVIDS'],ft6:['foot/nb22/ft6.mp4','Allied drone tests, Project Flytrap 5.0, 2026 (illustrative) · DVIDS'],nr1:['foot/nb22/nr1.mp4','Neptune strike aftermath, Rostov Oblast, 13 Nov 2026 · Ukrainian Navy'],nr2:['foot/nb22/nr2.mp4','Neptune strike aftermath, Rostov Oblast, 13 Nov 2026 · Ukrainian Navy'],cu4:['foot/nb22/cu4.mp4','Counter-drone course, Poland (illustrative) · DVIDS'],cu2:['foot/nb22/cu2.mp4','Counter-drone course, Poland (illustrative) · DVIDS'],cu1:['foot/nb22/cu1.mp4','Counter-drone course, Poland (illustrative) · DVIDS'],cn4:['foot/nb22/cn4.mp4','Drone training, Latvia, 2026 (illustrative) · DVIDS'],hn6:['foot/nb22/hn6.mp4','Fixed-wing drone training, Germany, 2026 (illustrative) · U.S. Army / DVIDS'],lt4:['foot/nb22/lt4.mp4','Lithuanian Riflemen\'s Union exercise, 2026 · DVIDS'],ft4:['foot/nb22/ft4.mp4','Allied drone tests, Project Flytrap 5.0, 2026 (illustrative) · DVIDS'],ft2:['foot/nb22/ft2.mp4','Allied drone tests, Project Flytrap 5.0, 2026 (illustrative) · DVIDS'],sb4:['foot/nb22/sb4.mp4','Drone training, Poland, 2026 (illustrative) · U.S. Army / DVIDS'],ft5:['foot/nb22/ft5.mp4','Allied drone tests, Project Flytrap 5.0, 2026 (illustrative) · DVIDS'],hn7:['foot/nb22/hn7.mp4','Fixed-wing drone training, Germany, 2026 (illustrative) · U.S. Army / DVIDS'],cn6:['foot/nb22/cn6.mp4','Drone training, Latvia, 2026 (illustrative) · DVIDS'],ft7:['foot/nb22/ft7.mp4','Allied drone tests, Project Flytrap 5.0, 2026 (illustrative) · DVIDS'],cu3:['foot/nb22/cu3.mp4','Counter-drone course, Poland (illustrative) · DVIDS'],cu6:['foot/nb22/cu6.mp4','Counter-drone course, Poland (illustrative) · DVIDS'],sb5:['foot/nb22/sb5.mp4','Drone training, Poland, 2026 (illustrative) · U.S. Army / DVIDS'],ev1:['foot/nb22/ev1.mp4','EMERCOM medical evacuation, 11 Dec 2026 · EMERCOM of Russia'],ev5:['foot/nb22/ev5.mp4','EMERCOM medical evacuation, 11 Dec 2026 · EMERCOM of Russia'],th1:['foot/nb22/th1.mp4','Gov. Slyusar at Taganrog hospital, 9 Dec 2026 · Rostov Region Governor'],th5:['foot/nb22/th5.mp4','Gov. Slyusar at Taganrog hospital, 9 Dec 2026 · Rostov Region Governor'],th4:['foot/nb22/th4.mp4','Gov. Slyusar at Taganrog hospital, 9 Dec 2026 · Rostov Region Governor'],th3:['foot/nb22/th3.mp4','Gov. Slyusar at Taganrog hospital, 9 Dec 2026 · Rostov Region Governor'],ev4:['foot/nb22/ev4.mp4','EMERCOM medical evacuation, 11 Dec 2026 · EMERCOM of Russia'],pd2:['foot/nb22/pd2.mp4','Emergency drill, Poland, 2025 (archive) · U.S. Army / DVIDS'],th2:['foot/nb22/th2.mp4','Gov. Slyusar at Taganrog hospital, 9 Dec 2026 · Rostov Region Governor'],ev6:['foot/nb22/ev6.mp4','EMERCOM medical evacuation, 11 Dec 2026 · EMERCOM of Russia'],ev3:['foot/nb22/ev3.mp4','EMERCOM medical evacuation, 11 Dec 2026 · EMERCOM of Russia'],ch2:['foot/nb22/ch2.mp4','Chernihiv, 9 Dec 2026 · Ministry of Internal Affairs of Ukraine'],ch5:['foot/nb22/ch5.mp4','Chernihiv, 9 Dec 2026 · Office of the President of Ukraine'],ch6:['foot/nb22/ch6.mp4','Chernihiv, 9 Dec 2026 · National Police of Ukraine'],pl1:['foot/nb22/pl1.mp4','Dmitry Polyansky, Vienna, 8 Dec 2026 · Russian Mission to the OSCE'],pu2:['foot/nb22/pu2.mp4','Year-end press conference, 10 Dec 2026 · kremlin.ru'],pu9:['foot/nb22/pu9.mp4','Year-end press conference, 10 Dec 2026 · kremlin.ru'],pu5:['foot/nb22/pu5.mp4','Year-end press conference, 10 Dec 2026 · kremlin.ru'],pu6:['foot/nb22/pu6.mp4','Year-end press conference, 10 Dec 2026 · kremlin.ru'],pu7:['foot/nb22/pu7.mp4','Year-end press conference, 10 Dec 2026 · kremlin.ru'],bf1:['foot/nb22/bf1.mp4','Baltiysk, 5 Dec 2026 · Vesti Kaliningrad'],bf3:['foot/nb22/bf3.mp4','Baltiysk, 5 Dec 2026 · Vesti Kaliningrad'],pu3:['foot/nb22/pu3.mp4','Year-end press conference, 10 Dec 2026 · kremlin.ru'],xbflag2:['foot/nb22/xbflag2.mp4','German Army Air Defence, Lüneburg, 7 Dec 2026 · Bundeswehr'],pu10:['foot/nb22/pu10.mp4','Year-end press conference, 10 Dec 2026 · kremlin.ru'],pu11:['foot/nb22/pu11.mp4','Year-end press conference, 10 Dec 2026 · kremlin.ru'],pu4:['foot/nb22/pu4.mp4','Year-end press conference, 10 Dec 2026 · kremlin.ru'],xbsky1:['foot/nb22/xbsky1.mp4','German Army Air Defence, Lüneburg, 7 Dec 2026 · Bundeswehr'],xbmar4:['foot/nb22/xbmar4.mp4','German Army Air Defence, Lüneburg, 7 Dec 2026 · Bundeswehr'],xbmar5:['foot/nb22/xbmar5.mp4','German Army Air Defence, Lüneburg, 7 Dec 2026 · Bundeswehr'],xrrp2:['foot/nb22/xrrp2.mp4','Victory Day parade, Moscow, 9 May 2026 · Kremlin'],bf2:['foot/nb22/bf2.mp4','Baltiysk, 5 Dec 2026 · Vesti Kaliningrad'],bm1:['foot/nb22/bm1.mp4','Berlin, 19 Nov 2026 · © European Union'],xrkr2:['foot/nb22/xrkr2.mp4','Victory Day parade, Moscow, 9 May 2026 · Kremlin'],xbsky2:['foot/nb22/xbsky2.mp4','German Army Air Defence, Lüneburg, 7 Dec 2026 · Bundeswehr'],xrkr1:['foot/nb22/xrkr1.mp4','Victory Day parade, Moscow, 9 May 2026 · Kremlin'],xrart1:['foot/nb22/xrart1.mp4','Victory Day parade, Moscow, 9 May 2026 · Kremlin'],xrrp1:['foot/nb22/xrrp1.mp4','Victory Day parade, Moscow, 9 May 2026 · Kremlin'],bf4:['foot/nb22/bf4.mp4','Baltiysk, 5 Dec 2026 · Vesti Kaliningrad'],xrrb4:['foot/nb22/xrrb4.mp4','Victory Day parade, Moscow, 9 May 2026 · Kremlin'],pd1:['foot/nb22/pd1.mp4','Emergency drill, Poland, 2025 (archive) · U.S. Army / DVIDS'],xrrb5:['foot/nb22/xrrb5.mp4','Victory Day parade, Moscow, 9 May 2026 · Kremlin'],ch3:['foot/nb22/ch3.mp4','Chernihiv, 9 Dec 2026 · Ministry of Internal Affairs of Ukraine'],ch9:['foot/nb22/ch9.mp4','Chernihiv, 9 Dec 2026 · National Police of Ukraine']});
B('It was the middle of a working day in Taganrog.','tm3',0.1,(t,l,s)=>{dim(.08);});
B('The day shift was on the floor.','mo6',0.1,(t,l,s)=>{dim(.08);});
B('Workers were standing at their machines,','hn3',0.1,(t,l,s)=>{dim(.08);});
B('building small, cheap drones','mo1',0.1,(t,l,s)=>{dim(.08);});
B('that would soon be flying over Ukrainian trenches.','mo3',0.1,(t,l,s)=>{dim(.08);});
S('Then the sirens started.',[38.9,47.25,8.2,8.6],(t,l,s)=>{ru(t,s.t0,{fa:.4});pin9(P9.tag,'TAGANROG',t,s.t0+.2,RUC,{dy:70});ring9(P9.tag,120,t,s.t0+.5,'#ff3b2f',{dash:[16,10]});},{sx:[[0,'whoosh_long',-20]]});
S('Within minutes, three or four missiles',[37.4,47.9,6.6,7.0],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1);pin9(P9.tag,'TAGANROG',t,s.t0+.2,RUC,{dy:70});strike(t,s.t0+.6,P9.tag);if(t>s.t0+2.6)tagLbl('3–4 MISSILES · ONE FACTORY',W/2,H-150,'#ffd23c',A(t,s.t0+2.6,.3));});
B('Forty-five minutes later, the city lifted the alert.','tm1',0.1,(t,l,s)=>{dim(.08);});
B('city lifted the alert.','tm6',0.1,(t,l,s)=>{dim(.08);});
B('By then, three workshops were gone.','tm6',3.09,(t,l,s)=>{dim(.08);chip('3 WORKSHOPS DESTROYED',0,330,t,s.t0+0.4,C.red);});
B('The next day, Ukraine\'s General Staff said it out loud.','nd2',0.1,(t,l,s)=>{dim(.08);});
S('"Three workshops were destroyed, one was damaged.',[30,50,4,4],(t,l,s)=>stmt('img_ss_genstaff',null,'flag_ua','GENERAL STAFF','ARMED FORCES OF UKRAINE',t,s,C.cyan,{src:'General Staff of the AFU · 10 DEC 2026'}));
B('And one line from their statement said everything about why.','ad3',0.1,(t,l,s)=>{dim(.08);});
B('"Every workshop hit means fewer enemy drones','ad4',0.1,(t,l,s)=>{dim(.08);chip('"FEWER ENEMY DRONES" · GENERAL STAFF',0,330,t,s.t0+0.4,C.amber);});
B('enemy drones over Ukrainian','ad2',0.1,(t,l,s)=>{dim(.08);});
S('And just one day later, Vladimir Putin',[28,53.5,4.2,4.5],(t,l,s)=>{ru(t,s.t0);liftKal(t,s.t0+.3,{h:22});['616','440','826','250','276'].forEach((id,i)=>liftId(id,t,s.t0+.6+i*.15,NB,{h:8,fa:.6}));neon([P9.mos,[30,56],[24.5,55.3],[21.3,54.85]],t,s.t0+1.4,1.4,'#ff3b2f',{w:6});});
B('And about moving more of them to NATO\'s border.','pu1',0.1,(t,l,s)=>{dim(.08);});
B('So two questions now hang over this week.','lt1',0.1,(t,l,s)=>{dim(.08);});
B('Why does Ukraine keep coming back to this one factory?','tm4',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 1',0,330,t,s.t0+0.4,C.amber);});
B('And why is Putin answering with threats aimed not at Kyiv,','pu8',0.1,(t,l,s)=>{dim(.08);chip('QUESTION 2',0,330,t,s.t0+0.4,C.amber);});
B('To answer both, we have to start with what was being built','mo4',0.1,(t,l,s)=>{dim(.08);tag('1 · THE FACTORY',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('with what was being','mo8',0.1,(t,l,s)=>{dim(.08);});
S('The factory belongs to a company called Atlant Aero.',[38.3,47.4,7.0,7.4],(t,l,s)=>{ru(t,s.t0,{fa:.4});ua(t,s.t0+.1,{fa:.45});pin9(P9.tag,'TAGANROG',t,s.t0+.3,RUC,{dy:70});pin9(P9.ros,'ROSTOV-ON-DON',t,s.t0+.6,'#ffffff',{dy:-60});if(t>s.t0+1.2)tagLbl('ATLANT AERO · SEA OF AZOV',W/2,H-150,'#ff3b2f',A(t,s.t0+1.2,.3));},{sx:[[0,'whoosh_long',-20]]});
S('about one hundred and seventy kilometres from the front line.',[37.6,47.7,6.8,7.1],(t,l,s)=>{ua(t,s.t0-2);ru(t,s.t0-2);pin9(P9.tag,'TAGANROG',t,s.t0-2,RUC,{dy:70});neon([P9.don,P9.tag],t,s.t0+.3,1.2,'#ffffff',{w:5,dash:[14,10]});if(t>s.t0+1.4)tagLbl('~170 KM FROM THE FRONT',W/2,H-150,'#ffd23c',A(t,s.t0+1.4,.3));});
S('Taganrog is not a small town.',[38.9,47.22,8.6,9.0],(t,l,s)=>{ru(t,s.t0,{fa:.35});pin9(P9.tag,'ATLANT AERO',t,s.t0+.3,'#ff3b2f',{dy:70,dx:-80});pin9([38.95,47.26],'BERIEV PLANT',t,s.t0+.8,'#ffffff',{dy:-60,dx:80});if(t>s.t0+1.5)tagLbl('~250,000 PEOPLE',W/2,H-150,'#ffffff',A(t,s.t0+1.5,.3));});
B('It is also home to the Beriev aircraft plant,','tm2',0.1,(t,l,s)=>{dim(.08);});
B('plant, part of Russia\'s','tm5',0.1,(t,l,s)=>{dim(.08);});
B('During the attack, local residents reported explosions near both factories.','cn1',0.1,(t,l,s)=>{dim(.08);});
B('reported explosions near both','sb1',0.1,(t,l,s)=>{dim(.08);});
B('But according to Ukraine\'s security service, Atlant Aero develops,','mo2',0.1,(t,l,s)=>{dim(.08);});
B('builds and tests the Molniya drone,','hn1',0.1,(t,l,s)=>{dim(.08);});
B('and makes parts for the larger Orion strike drone.','hn4',0.1,(t,l,s)=>{dim(.08);});
B('The Molniya is not a glamorous weapon.','mo7',0.1,(t,l,s)=>{dim(.08);});
B('It is a light, fixed-wing drone,','sb2',0.1,(t,l,s)=>{dim(.08);});
B('cheap enough to lose by the hundreds.','hn8',0.1,(t,l,s)=>{dim(.08);});
B('Russian troops use it to scout and to strike.','mo5',0.1,(t,l,s)=>{dim(.08);});
B('And that is exactly the problem for Ukraine.','lt5',0.1,(t,l,s)=>{dim(.08);});
B('A weapon that cheap can be built in huge numbers,','mo1',2.3,(t,l,s)=>{dim(.08);});
B('be built in huge','sb3',0.1,(t,l,s)=>{dim(.08);});
B('and it can be sent over the same trench again and again.','lt3',0.1,(t,l,s)=>{dim(.08);});
B('the same trench again','cn5',0.1,(t,l,s)=>{dim(.08);});
S('Its reach has spread far beyond Ukraine.',[15,33,2.6,2.9],(t,l,s)=>{ru(t,s.t0,{fa:.5});liftId('466',t,s.t0+.6,'#ffd23c',{h:8,fa:.7});neon([P9.tag,[25,38],[8,25],P9.mali],t,s.t0+.8,2.0,'#ff3b2f',{w:5});icon3('flagw_geran3',P9.mali,90,t,s.t0+2.6,{lab:'MALI',col:'#ffd23c'});});
S('Ukraine\'s General Staff says this one plant',[37.2,48.0,6.4,6.8],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1);pin9(P9.tag,'ATLANT AERO',t,s.t0+.2,RUC,{dy:70});[[37.9,47.9],[37.5,48.2],[36.8,47.9],[37.2,47.6]].forEach((p,i)=>mover('flagw_geran3',[P9.tag,p],t,s.t0+.8+i*.35,2.0,'#ff3b2f',{L:60}));});
B('And here is a detail that matters.','hn5',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s military intelligence says it identified nine key machines','cu5',0.1,(t,l,s)=>{dim(.08);chip('9 KEY MACHINES',0,330,t,s.t0+0.4,C.amber);});
B('nine key machines inside','lt2',0.1,(t,l,s)=>{dim(.08);});
B('Eight of them, it says, came from Chinese manufacturers.','hn2',0.1,(t,l,s)=>{dim(.08);chip('8 · CHINA',0,330,t,s.t0+0.4,C.red);});
B('One came from an American company.','sb6',0.1,(t,l,s)=>{dim(.08);chip('1 · USA',0,330,t,s.t0+0.4,C.red);});
B('Now, here is where the story gets interesting.','nl1',0.1,(t,l,s)=>{dim(.08);tag('2 · FOUR STRIKES',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('This was not the first time.',[38.2,47.6,6.9,7.2],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0);pin9(P9.tag,'ATLANT AERO',t,s.t0+.2,RUC,{dy:70});[['JAN',.6],['APR',1.6],['SEP',2.6],['DEC',3.6]].forEach(([m,d],i)=>{strike(t,s.t0+d,P9.tag,{from:[LA[i%3]]});if(t>s.t0+d+1.6)tagLbl(m,W/2-300+i*200,H-150,i==3?'#ff3b2f':'#ffd23c',A(t,s.t0+d+1.6,.3));});},{sx:[[0,'whoosh_long',-20]]});
B('In April, the Ukrainian Navy said Neptune cruise missiles','ft1',0.1,(t,l,s)=>{dim(.08);chip('APRIL · NEPTUNE',0,330,t,s.t0+0.4,C.amber);});
B('Neptune cruise missiles struck','ft6',0.1,(t,l,s)=>{dim(.08);});
B('In September, Ukrainian monitoring channels reported','nr1',0.1,(t,l,s)=>{dim(.08);chip('SEPTEMBER',0,330,t,s.t0+0.4,C.amber);});
B('reported three production buildings','nr2',0.1,(t,l,s)=>{dim(.08);});
B('And still, the factory kept working.','cu4',0.1,(t,l,s)=>{dim(.08);});
B('Which is why Ukraine came back a fourth time.','cu2',0.1,(t,l,s)=>{dim(.08);chip('DECEMBER',0,330,t,s.t0+0.4,C.red);});
S('Think about what that tells you.',[37.8,47.9,6.6,6.9],(t,l,s)=>{ua(t,s.t0-2);ru(t,s.t0-2);pin9(P9.tag,'ATLANT AERO',t,s.t0-2,RUC,{dy:70});ring9(P9.tag,150,t,s.t0+.4,'#ffd23c',{dash:[18,12]});strike(t,s.t0+2.5,P9.tag);if(t>s.t0+4.4)tagLbl('ALERT LIFTED AFTER 45 MIN',W/2,H-150,'#ffd23c',A(t,s.t0+4.4,.3));});
B('It sits within range of Ukrainian missiles and drones.','cu1',0.1,(t,l,s)=>{dim(.08);});
B('of Ukrainian missiles and','cn4',0.1,(t,l,s)=>{dim(.08);});
B('And yet, on a normal working day, missiles got through again,','hn6',0.1,(t,l,s)=>{dim(.08);});
B('working day, missiles got','lt4',0.1,(t,l,s)=>{dim(.08);});
B('and the alert was over in under an hour.','ft4',0.1,(t,l,s)=>{dim(.08);});
B('over in under an','ft2',0.1,(t,l,s)=>{dim(.08);});
B('So that brings us back to our first question.','cn5',2.88,(t,l,s)=>{dim(.08);});
B('Why this factory, again and again?','sb4',0.1,(t,l,s)=>{dim(.08);});
B('Because the war has changed.','ft4',2.87,(t,l,s)=>{dim(.08);});
B('The biggest killer on the front line today is not a tank or a jet.','ft2',2.87,(t,l,s)=>{dim(.08);});
B('today is not a','ft5',0.1,(t,l,s)=>{dim(.08);});
B('It is the drone.','sb1',3.74,(t,l,s)=>{dim(.08);});
B('And every drone that never leaves the factory','hn7',0.1,(t,l,s)=>{dim(.08);});
B('is one that never reaches a Ukrainian position.','cn6',0.1,(t,l,s)=>{dim(.08);});
B('reaches a Ukrainian position.','ft7',0.1,(t,l,s)=>{dim(.08);});
B('Hitting the machines, the workshops and the assembly lines','cu3',0.1,(t,l,s)=>{dim(.08);});
B('is slower than hitting soldiers.','cu6',0.1,(t,l,s)=>{dim(.08);});
B('But it is the only way to cut the supply at its source.','cn1',3.74,(t,l,s)=>{dim(.08);});
B('to cut the supply','sb5',0.1,(t,l,s)=>{dim(.08);});
B('And this time, Ukraine struck in broad daylight,','tm2',0.1,(t,l,s)=>{dim(.08);});
B('broad daylight, during a','tm6',0.1,(t,l,s)=>{dim(.08);});
B('That is not a random choice.','hn6',2.7,(t,l,s)=>{dim(.08);});
B('A factory is only producing when the workers are there.','lt4',2.7,(t,l,s)=>{dim(.08);});
B('when the workers are','cu1',2.74,(t,l,s)=>{dim(.08);});
B('Now, it would not be honest to stop the story here.','ev1',0.1,(t,l,s)=>{dim(.08);tag('3 · THE COST',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Because this strike came with a heavy cost on the ground.','ev5',0.1,(t,l,s)=>{dim(.08);});
B('Rostov\'s governor, Yuri Slyusar, called it','th1',0.1,(t,l,s)=>{dim(.08);});
B('it a big tragedy','th5',0.1,(t,l,s)=>{dim(.08);});
S('Officially, nine people were killed',[30,50,4,4],(t,l,s)=>stmt('img_ss_toll',null,'flag_ru','OFFICIAL TOLL','ROSTOV REGION GOVERNOR',t,s,C.red,{src:'The Irish Times · 9 DEC 2026'}));
B('Russian state media later reported the death toll had risen to fourteen,','th5',3.45,(t,l,s)=>{dim(.08);chip('14 DEAD · 100+ WOUNDED (RUSSIAN STATE MEDIA)',0,330,t,s.t0+0.4,C.red);});
B('fourteen, with more than','th4',0.1,(t,l,s)=>{dim(.08);});
B('Four apartment buildings were damaged,','cn4',2.74,(t,l,s)=>{dim(.08);});
B('with part of a','sb3',2.79,(t,l,s)=>{dim(.08);});
B('and more than fifty cars.','lt3',2.88,(t,l,s)=>{dim(.08);});
B('The city declared today, December 11th, a day of mourning.','th4',5.51,(t,l,s)=>{dim(.08);});
B('11th, a day of','th3',0.1,(t,l,s)=>{dim(.08);});
B('Flags were lowered across the city,','ev4',0.1,(t,l,s)=>{dim(.08);});
S('And notice what the governor did not say.',[30,50,4,4],(t,l,s)=>stmt('img_ss_gov',null,'flag_ru','YURI SLYUSAR','ROSTOV REGION GOVERNOR',t,s,C.red,{src:'Euromaidan Press · 10 DEC 2026'}));
B('He never mentioned Atlant Aero.','hn1',3.04,(t,l,s)=>{dim(.08);});
B('He never mentioned drones.','pd2',0.1,(t,l,s)=>{dim(.08);});
B('Both Russia and Ukraine say they do not target civilians.','th2',0.1,(t,l,s)=>{dim(.08);});
B('But the plant sits inside a city.','tm1',0.1,(t,l,s)=>{dim(.08);});
B('And when missiles hit a factory surrounded by homes,','tm3',0.1,(t,l,s)=>{dim(.08);});
B('the people living nearby pay part of the price.','ev5',5.42,(t,l,s)=>{dim(.08);});
B('pay part of the','ev6',0.1,(t,l,s)=>{dim(.08);});
B('Some local residents, according to the independent outlet Astra,','ev6',2.63,(t,l,s)=>{dim(.08);});
B('Astra, do not even','ev3',0.1,(t,l,s)=>{dim(.08);});
S('The war did not pause for any of this.',[34.8,49.4,5.6,5.9],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1);pin9(P9.tag,'TAGANROG',t,s.t0+.3,RUC,{dy:70});pin9(P9.cher,'CHERNIHIV',t,s.t0+1.2,'#ffd500',{dy:-60});mover('flagw_geran3',[[34.5,53.6],[32.6,52.6],P9.cher],t,s.t0+1.6,2.2,'#ff3b2f',{L:70});if(t>s.t0+3.8){const [x,y]=pr(P9.cher);boom(x,y,t,s.t0+3.8);}if(t>s.t0+4.2)tagLbl('SAME DAY · CHERNIHIV MALL HIT',W/2,H-150,'#ff3b2f',A(t,s.t0+4.2,.3));},{sx:[[0,'whoosh_long',-20]]});
B('On both sides of the border, civilians keep paying','ch2',0.1,(t,l,s)=>{dim(.08);});
B('factories and front lines','ch5',0.1,(t,l,s)=>{dim(.08);});
B('Russia moved quickly to use the moment.','ch6',0.1,(t,l,s)=>{dim(.08);});
S('At the OSCE in Vienna',[26,51.5,4.3,4.6],(t,l,s)=>{ru(t,s.t0,{fa:.4});liftId('040',t,s.t0+.2,'#ffffff',{h:8,fa:.7});pin9(P9.vie,'VIENNA · OSCE',t,s.t0+.4,'#ffd23c',{dy:-60});neon([P9.mos,[28,52],P9.vie],t,s.t0+.6,1.4,'#ff3b2f',{w:5});});
S('"This is no news for us," he said,',[30,50,4,4],(t,l,s)=>stmt('img_ss_osce',null,'flag_ru','DMITRY POLYANSKY','RUSSIA\'S ENVOY TO THE OSCE',t,s,C.red,{src:'TASS · 10 DEC 2026'}));
B('And that word, Europe, is the key to everything that came next.','pl1',0.1,(t,l,s)=>{dim(.08);});
B('Because on December 10th, one day after Taganrog,','pu2',0.1,(t,l,s)=>{dim(.08);tag('4 · PUTIN\'S ANSWER',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Taganrog, Putin held his','pu9',0.1,(t,l,s)=>{dim(.08);});
B('And he did not focus his anger on Kyiv.','pu5',0.1,(t,l,s)=>{dim(.08);});
B('He pointed it at Europe.','pu6',0.1,(t,l,s)=>{dim(.08);});
S('He brought up a transcript',[8,53,4.3,4.6],(t,l,s)=>{liftId('826',t,s.t0,'#ffffff',{h:10});liftId('250',t,s.t0+.2,'#ffffff',{h:10});liftKal(t,s.t0+.4,{h:20});neon([P9.lon,[8,55.5],[19.8,54.8]],t,s.t0+.8,1.6,'#ff3b2f',{w:5,dash:[14,10]});neon([P9.par,[12,52.5],[19.8,54.6]],t,s.t0+1.1,1.6,'#ff3b2f',{w:5,dash:[14,10]});if(t>s.t0+2.4)tagLbl('THE "CALL" · BOTH LEADERS DENY IT',W/2,H-150,'#ffd23c',A(t,s.t0+2.4,.3));},{sx:[[0,'whoosh_long',-20]]});
S('Both leaders have denied that any such call ever took place.',[30,50,4,4],(t,l,s)=>stmt('img_ss_deny',null,'flag_gb','DOWNING STREET & ÉLYSÉE','JOINT STATEMENT',t,s,C.cyan,{src:'GOV.UK · 4 DEC 2026'}));
B('Putin admitted there is no public audio.','pu7',0.1,(t,l,s)=>{dim(.08);});
B('He even said the text could not be forensically tested.','pu9',4.07,(t,l,s)=>{dim(.08);});
S('And then he said, "We can\'t ignore such statements.',[30,50,4,4],(t,l,s)=>stmt('img_ss_putin','ph_putin','flag_ru','VLADIMIR PUTIN','PRESIDENT OF RUSSIA',t,s,C.red,{src:'kremlin.ru · 10 DEC 2026'}));
S('He announced that Russia will strengthen the military defense of Kaliningrad',[21.0,54.8,7.6,8.0],(t,l,s)=>{liftId('616',t,s.t0,NB,{h:8,fa:.7});liftId('440',t,s.t0+.1,NB,{h:8,fa:.7});liftKal(t,s.t0+.3,{h:22});bigLbl('KALININGRAD',P9.kal,t,s.t0+.6,{dy:75,size:50});[['flagw_launcher_truck',[20.3,54.9],150],['flagw_radar_dish',[21.4,54.75],110],['flagw_warship',[19.8,54.7],90]].forEach(([k,p,w],i)=>icon3(k,p,w,t,s.t0+1.4+i*.4));});
B('Kaliningrad already hosts Russia\'s Baltic Fleet','bf1',0.1,(t,l,s)=>{dim(.08);});
B('and nuclear-capable Iskander missiles.','bf3',0.1,(t,l,s)=>{dim(.08);});
B('Putin did not say which new systems would go there.','pu3',0.1,(t,l,s)=>{dim(.08);});
B('He only said he had given orders to the Defense Ministry','xbflag2',0.1,(t,l,s)=>{dim(.08);});
B('He said the new assets would, quote,','pu10',0.1,(t,l,s)=>{dim(.08);chip('"WE WILL STRENGTHEN KALININGRAD\'S DEFENCE"',0,330,t,s.t0+0.4,C.red);});
B('anyone to even think','pu11',0.1,(t,l,s)=>{dim(.08);});
S('Then came the nuclear reminder.',[29,54,4.0,4.3],(t,l,s)=>{ru(t,s.t0,{fa:.7});liftKal(t,s.t0+.1,{h:22});[P9.lon,P9.par,P9.ber,P9.war,P9.vil].forEach((c,i)=>ring9(c,60,t,s.t0+1.0+i*.25,'#ff3b2f',{dash:[10,8]}));if(t>s.t0+2.4)tagLbl('"40× HIROSHIMA"',W/2,H-150,'#ff3b2f',A(t,s.t0+2.4,.3));});
B('And he claimed that "the strategic initiative rests entirely in our hands.','pu4',0.1,(t,l,s)=>{dim(.08);});
B('initiative rests entirely in','pu10',4.99,(t,l,s)=>{dim(.08);});
B('So that brings us to our second question.','xbsky1',0.1,(t,l,s)=>{dim(.08);});
B('Why answer a Ukrainian strike with threats aimed at Europe?','pu8',6.16,(t,l,s)=>{dim(.08);});
B('with threats aimed at','pu11',4.99,(t,l,s)=>{dim(.08);});
S('Because Putin knows where Ukraine\'s long-range strength comes from.',[22,50.5,4.1,4.4],(t,l,s)=>{ua(t,s.t0);['826','250','276','616','208','752'].forEach((id,i)=>liftId(id,t,s.t0+.3+i*.15,NB,{h:8,fa:.65}));[P9.ber,P9.par,P9.lon,P9.war].forEach((c,i)=>neon([c,P9.kyiv],t,s.t0+1.4+i*.25,1.2,'#39ff6a',{w:5}));});
B('Making Europe feel the risk is cheaper','xbmar4',0.1,(t,l,s)=>{dim(.08);});
B('cheaper than stopping every','xbmar5',0.1,(t,l,s)=>{dim(.08);});
B('Look at the timing again.','lt5',3.62,(t,l,s)=>{dim(.08);});
B('Ukraine hits a drone factory deep inside Russia.','nr2',3.94,(t,l,s)=>{dim(.08);});
B('factory deep inside Russia.','xbsky1',3.3,(t,l,s)=>{dim(.08);});
B('Russia\'s envoy blames Europe.','xrrp2',0.1,(t,l,s)=>{dim(.08);});
B('And the very next day, Russia\'s president talks about NATO plotting','xbmar4',3.76,(t,l,s)=>{dim(.08);});
B('talks about NATO plotting','xbmar5',3.76,(t,l,s)=>{dim(.08);});
B('and about weapons forty times stronger than Hiroshima.','bf2',0.1,(t,l,s)=>{dim(.08);});
B('The message is not really for Kyiv.','bm1',0.1,(t,l,s)=>{dim(.08);});
B('It is for the voters and governments who decide how much help','xrkr2',0.1,(t,l,s)=>{dim(.08);});
B('decide how much help','xbsky2',0.1,(t,l,s)=>{dim(.08);});
B('And a fake call is useful.','xrkr1',0.1,(t,l,s)=>{dim(.08);});
B('It gives Moscow a reason to send more weapons toward NATO','xrart1',0.1,(t,l,s)=>{dim(.08);});
B('toward NATO without admitting','xbflag2',6.34,(t,l,s)=>{dim(.08);});
S('The Wall Street Journal put it bluntly in its headline.',[30,50,4,4],(t,l,s)=>stmt('img_ss_wsj',null,'flag_us','THE WALL STREET JOURNAL','11 DEC 2026',t,s,C.amber,{src:'via RealClearDefense · 11 DEC 2026'}));
B('Putin is using a fake call to justify adding weapons','xbsky1',6.1,(t,l,s)=>{dim(.08);});
B('to justify adding weapons','xrrp2',3.08,(t,l,s)=>{dim(.08);});
B('But here is where the story gets difficult for Europe.','xrkr1',2.62,(t,l,s)=>{dim(.08);tag('5 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Some analysts warn against brushing this off.','xbmar4',7.41,(t,l,s)=>{dim(.08);});
B('Russia does not need the transcript to be real.','xbmar5',7.41,(t,l,s)=>{dim(.08);});
B('It only needs a reason.','xrrp1',0.1,(t,l,s)=>{dim(.08);});
B('And once new weapons are in Kaliningrad, they stay there.','bf1',3.24,(t,l,s)=>{dim(.08);});
B('in Kaliningrad, they stay','bf4',0.1,(t,l,s)=>{dim(.08);});
B('Every new deployment pushes the line a little further,','xrkr2',3.9,(t,l,s)=>{dim(.08);});
B('and every warning that turns out to be bluster','xbsky2',3.9,(t,l,s)=>{dim(.08);});
B('bluster makes the next','xrrb4',0.1,(t,l,s)=>{dim(.08);});
B('There is another side too.','pd1',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s real weakness this week was not in Kaliningrad.','xrrb5',0.1,(t,l,s)=>{dim(.08);});
B('week was not in','hn3',2.3,(t,l,s)=>{dim(.08);});
B('It was in Taganrog.','ft1',3.55,(t,l,s)=>{dim(.08);});
B('A factory one hundred and seventy kilometres from the front,','tm4',0.1,(t,l,s)=>{dim(.08);});
B('the front, hit four','tm5',0.1,(t,l,s)=>{dim(.08);});
B('And the governor of the region could not even bring himself to name it.','th3',0.1,(t,l,s)=>{dim(.08);});
B('not even bring himself','th5',0.1,(t,l,s)=>{dim(.08);});
B('Talking about Hiroshima is a lot easier than explaining that.','pu6',2.9,(t,l,s)=>{dim(.08);});
B('lot easier than explaining','pu8',0.1,(t,l,s)=>{dim(.08);});
B('So where does that leave us?','cu6',0.1,(t,l,s)=>{dim(.08);});
S('Ukraine has shown it can reach deep into Russia',[37.0,49.0,5.8,6.2],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1);strike(t,s.t0+.5,P9.tag);mover('flagw_geran3',[[34.5,53.6],[32.6,52.6],P9.cher],t,s.t0+2.6,2.2,'#ff3b2f',{L:70});},{sx:[[0,'whoosh_long',-20]]});
B('Russia has shown it will answer not only with missiles on Ukrainian cities,','ch3',0.1,(t,l,s)=>{dim(.08);});
B('but with louder threats toward NATO.','lt1',0.1,(t,l,s)=>{dim(.08);});
B('And caught in the middle are the people in apartment blocks','ch5',4.62,(t,l,s)=>{dim(.08);});
B('people in apartment blocks','ch9',0.1,(t,l,s)=>{dim(.08);});
B('on both sides of the border.','ft6',0.1,(t,l,s)=>{dim(.08);});
S('So here is the question.',[18,53,4.6,4.9],(t,l,s)=>{['616','440','276','250','826'].forEach((id,i)=>liftId(id,t,s.t0+i*.12,NB,{h:8,fa:.6}));liftKal(t,s.t0+.6,{h:22});ring9(P9.kal,140,t,s.t0+1.2,'#ff3b2f',{w:8});ua(t,s.t0+1.6,{fa:.45});});
B('Tell us what you think in the comments.','ft6',3.55,(t,l,s)=>{dim(.08);});
B('And if you want to see what happens next, subscribe to Northbound,','xbsky1',0.1,(t,l,s)=>{dim(.08);});
