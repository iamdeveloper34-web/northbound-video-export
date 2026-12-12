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
// ======================= NB23 MAPS =======================
const NB='#3d8bff',RUC='#ff2a1f';
Object.assign(P9,{kyiv:[30.52,50.45],zap:[35.14,47.84],was:[-77.04,38.90],bru:[4.35,50.85],dor:[23.88,51.18],usl:[28.32,59.68],bol:[36.00,53.44],vnu:[37.29,55.60],dom:[37.90,55.41],zhu:[38.12,55.56],min:[27.56,53.90],crim:[34.1,45.0]});
(function(){const r=byId['643'],u=byId['804'];if(!r||!u||r._cf)return;const isC=p=>{let x=0,y=0;p[0].forEach(q=>{x+=q[0];y+=q[1];});x/=p[0].length;y/=p[0].length;return x>32.3&&x<36.8&&y>44.2&&y<46.3;};const RP=r.geometry.type==='Polygon'?[r.geometry.coordinates]:r.geometry.coordinates;const cr=RP.filter(isC);if(!cr.length)return;byId['643']={...r,_cf:1,geometry:{type:'MultiPolygon',coordinates:RP.filter(p=>!isC(p))}};const UP=u.geometry.type==='Polygon'?[u.geometry.coordinates]:u.geometry.coordinates;byId['804']={...u,geometry:{type:'MultiPolygon',coordinates:UP.concat(cr)}};})();
function ua(t,t0,o={}){liftId('804',t,t0,'#ffd500',{h:8,fa:o.fa??.55,lw:3});}
function ru(t,t0,o={}){liftId('643',t,t0,RUC,{h:10,fa:o.fa??.5,lw:3});}
function pl(t,t0,o={}){liftId('616',t,t0,NB,{h:8,fa:o.fa??.6,lw:3});}
const X=(t,l,s)=>{dim(0);};
// ---- HOOK ----
// ---- KYIV ----
// ---- ZAPORIZHZHIA ----
// ---- THE CALL ----
// ---- DRONES ----
// ---- WASHINGTON / BRUSSELS ----

Object.assign(V,{uk1:['foot/nb23/uk1.mp4','Kyiv, 11 Dec 2026 · Ukrinform'],bd1:['foot/nb23/bd1.mp4','Polish border (archive, June 2026) · Polish Border Guard'],ul1:['foot/nb23/ul1.mp4','Ust-Luga, 12 Dec 2026 · Exilenova+ (Telegram)'],pu1:['foot/nb23/pu1.mp4','Human Rights Council meeting, 11 Dec 2026 · kremlin.ru'],ki1:['foot/nb23/ki1.mp4','Kyiv, 11 Dec 2026 · The Kyiv Independent'],ki2:['foot/nb23/ki2.mp4','Kyiv, 11 Dec 2026 · The Kyiv Independent'],bd3:['foot/nb23/bd3.mp4','Polish border (archive, June 2026) · Polish Border Guard'],bd2:['foot/nb23/bd2.mp4','Polish border (archive, June 2026) · Polish Border Guard'],ul3:['foot/nb23/ul3.mp4','Ust-Luga, 12 Dec 2026 · Exilenova+ (Telegram)'],zm2:['foot/nb23/zm2.mp4','Zaporizhzhia, 11–12 Dec 2026 · Ministry of Internal Affairs of Ukraine'],zm1:['foot/nb23/zm1.mp4','Zaporizhzhia, 11–12 Dec 2026 · Ministry of Internal Affairs of Ukraine'],zb1:['foot/nb23/zb1.mp4','Zaporizhzhia, 11 Dec 2026 · National Police of Ukraine'],pt2:['foot/nb23/pt2.mp4','Human Rights Council meeting, 11 Dec 2026 · kremlin.ru'],pt3:['foot/nb23/pt3.mp4','Human Rights Council meeting, 11 Dec 2026 · kremlin.ru'],un1:['foot/nb23/un1.mp4','Kyiv, 11 Dec 2026 · UA.News'],pw6:['foot/nb23/pw6.mp4','Prisoner exchange (archive, 2026) · Ombudsman of Ukraine / SBU'],pu2:['foot/nb23/pu2.mp4','Human Rights Council meeting, 11 Dec 2026 · kremlin.ru'],yna10:['foot/nb23/yna10.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],zm3:['foot/nb23/zm3.mp4','Zaporizhzhia, 11–12 Dec 2026 · Ministry of Internal Affairs of Ukraine'],ydr2:['foot/nb23/ydr2.mp4','Long-range drone unit, 2026 · Unmanned Systems Forces of Ukraine'],ydr3:['foot/nb23/ydr3.mp4','Long-range drone unit, 2026 · Unmanned Systems Forces of Ukraine'],xec1:['foot/nb23/xec1.mp4','European Commission, Brussels (archive) · © European Union'],kp1:['foot/nb23/kp1.mp4','Kyiv, 11 Dec 2026 · Pika (monitoring)'],kp2:['foot/nb23/kp2.mp4','Kyiv, 11 Dec 2026 · Pika (monitoring)'],kt3:['foot/nb23/kt3.mp4','Kyiv, 11 Dec 2026 · Kyiv24'],pp1:['foot/nb23/pp1.mp4','Kyiv, 11 Dec 2026 · Ukrinform'],pp2:['foot/nb23/pp2.mp4','Kyiv, 11 Dec 2026 · Ukrinform'],ul2:['foot/nb23/ul2.mp4','Ust-Luga, 12 Dec 2026 · Exilenova+ (Telegram)'],pw8:['foot/nb23/pw8.mp4','Prisoner exchange (archive, 2026) · Ombudsman of Ukraine / SBU'],pw7:['foot/nb23/pw7.mp4','Prisoner exchange (archive, 2026) · Ombudsman of Ukraine / SBU'],kt1:['foot/nb23/kt1.mp4','Kyiv, 11 Dec 2026 · Kyiv24'],kt2:['foot/nb23/kt2.mp4','Kyiv, 11 Dec 2026 · Kyiv24'],pw9:['foot/nb23/pw9.mp4','Prisoner exchange (archive, 2026) · Ombudsman of Ukraine / SBU'],ap2:['foot/nb23/ap2.mp4','Vnukovo airport, 11 Dec 2026 · Instagram user via monitoring'],vl1:['foot/nb23/vl1.mp4','Vladimir region, 11 Dec 2026 · Exilenova+ (Telegram)'],ap1:['foot/nb23/ap1.mp4','Vnukovo airport, 11 Dec 2026 · Instagram user via monitoring'],zb2:['foot/nb23/zb2.mp4','Zaporizhzhia, 11 Dec 2026 · National Police of Ukraine'],zb3:['foot/nb23/zb3.mp4','Zaporizhzhia, 11 Dec 2026 · National Police of Ukraine'],uk3:['foot/nb23/uk3.mp4','Kyiv, 11 Dec 2026 · Ukrinform'],uk2:['foot/nb23/uk2.mp4','Kyiv, 11 Dec 2026 · Ukrinform'],zo1:['foot/nb23/zo1.mp4','Zaporizhzhia, 11 Dec 2026 · Zaporizhzhia Regional Military Administration'],zo2:['foot/nb23/zo2.mp4','Zaporizhzhia, 11 Dec 2026 · Zaporizhzhia Regional Military Administration'],yna4:['foot/nb23/yna4.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],zm4:['foot/nb23/zm4.mp4','Zaporizhzhia, 11–12 Dec 2026 · Ministry of Internal Affairs of Ukraine'],zm5:['foot/nb23/zm5.mp4','Zaporizhzhia, 11–12 Dec 2026 · Ministry of Internal Affairs of Ukraine'],yna11:['foot/nb23/yna11.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],yna5:['foot/nb23/yna5.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],yna8:['foot/nb23/yna8.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],yna1:['foot/nb23/yna1.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],pw3:['foot/nb23/pw3.mp4','Prisoner exchange (archive, 2026) · Ombudsman of Ukraine / SBU'],pw4:['foot/nb23/pw4.mp4','Prisoner exchange (archive, 2026) · Ombudsman of Ukraine / SBU'],pw2:['foot/nb23/pw2.mp4','Prisoner exchange (archive, 2026) · Ombudsman of Ukraine / SBU'],bd4:['foot/nb23/bd4.mp4','Polish border (archive, June 2026) · Polish Border Guard'],uk4:['foot/nb23/uk4.mp4','Kyiv, 11 Dec 2026 · Ukrinform'],pw1:['foot/nb23/pw1.mp4','Prisoner exchange (archive, 2026) · Ombudsman of Ukraine / SBU'],ky2:['foot/nb23/ky2.mp4','Kyiv · Kyiv City Administration'],pp3:['foot/nb23/pp3.mp4','Kyiv, 11 Dec 2026 · Ukrinform'],ky4:['foot/nb23/ky4.mp4','Kyiv · Kyiv City Administration'],xcapb2:['foot/nb23/xcapb2.mp4','U.S. Capitol (archive) · DVIDS'],xcapb3:['foot/nb23/xcapb3.mp4','U.S. Capitol (archive) · DVIDS'],xcap1:['foot/nb23/xcap1.mp4','U.S. Capitol (archive) · DVIDS'],sn2:['foot/nb23/sn2.mp4','U.S. Senate, 11 Dec 2026 · APT (monitoring)'],xcap2:['foot/nb23/xcap2.mp4','U.S. Capitol (archive) · DVIDS'],xcap3:['foot/nb23/xcap3.mp4','U.S. Capitol (archive) · DVIDS'],xec2:['foot/nb23/xec2.mp4','European Commission, Brussels (archive) · © European Union'],ev1:['foot/nb23/ev1.mp4','Ursula von der Leyen, Nov 2026 · © European Union'],xec3:['foot/nb23/xec3.mp4','European Commission, Brussels (archive) · © European Union'],ev2:['foot/nb23/ev2.mp4','Ursula von der Leyen, Nov 2026 · © European Union'],xcapb1:['foot/nb23/xcapb1.mp4','U.S. Capitol (archive) · DVIDS']});
B('A general was assassinated in Kyiv,','uk1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('and the bomber escaped through Poland.','bd1',0.1,(t,l,s)=>{dim(.08);});
B('Hundreds of drones hit Russia.','ul1',0.1,(t,l,s)=>{dim(.08);});
B('And Putin suddenly offered a truce.','pu1',0.1,(t,l,s)=>{dim(.08);});
S('All of those shocks collided inside a single twenty-four-hour window.',[33,52,4.6,4.9],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1,{fa:.4});pl(t,s.t0+.2);pin9(P9.kyiv,'KYIV · CAR BOMB',t,s.t0+.5,'#ffd500',{dy:-60});pin9(P9.zap,'ZAPORIZHZHIA · BUSES',t,s.t0+1.2,'#ff3b2f',{dy:60});pin9(P9.mos,'MOSCOW · DRONES',t,s.t0+1.9,'#ffffff',{dy:-60});if(t>s.t0+2.6)tagLbl('ONE 24-HOUR WINDOW',W/2,H-150,'#ffd23c',A(t,s.t0+2.6,.3));},{sx:[[0,'whoosh_long',-20]]});
B('On Friday morning, a parked Hyundai Santa Fe exploded','ki1',0.1,(t,l,s)=>{dim(.08);});
B('busy street in central','ki2',0.1,(t,l,s)=>{dim(.08);});
B('while the man suspected of planting the bomb','bd3',0.1,(t,l,s)=>{dim(.08);});
B('bomb had already crossed','bd2',0.1,(t,l,s)=>{dim(.08);});
B('Hours later, two Russian strikes tore straight into public commuter buses','ul3',0.1,(t,l,s)=>{dim(.08);});
B('leaving at least twenty-seven people dead','zm2',0.1,(t,l,s)=>{dim(.08);});
B('including a child, and','zm1',0.1,(t,l,s)=>{dim(.08);});
B('It looked like the war was spiraling','zb1',0.1,(t,l,s)=>{dim(.08);});
B('And then, on that exact same day, the Kremlin got on the phone','pt2',0.1,(t,l,s)=>{dim(.08);});
B('Forty-five minutes later, Donald Trump announced','pt3',0.1,(t,l,s)=>{dim(.08);});
B('Putin had agreed to','un1',0.1,(t,l,s)=>{dim(.08);});
B('a major prisoner swap','pw6',0.1,(t,l,s)=>{dim(.08);});
B('an offer Moscow says Putin himself initiated.','pu2',0.1,(t,l,s)=>{dim(.08);});
B('Wait a second.','yna10',0.1,(t,l,s)=>{dim(.08);});
B('How does Moscow propose a truce on one of the bloodiest days in weeks','zm3',0.1,(t,l,s)=>{dim(.08);});
B('only for hundreds of drones to swarm toward Russia\'s capital','ydr2',0.1,(t,l,s)=>{dim(.08);});
B('Russia\'s capital hours after','ydr3',0.1,(t,l,s)=>{dim(.08);});
B('The answer isn\'t hidden in one headline.','ul1',2.22,(t,l,s)=>{dim(.08);});
B('It\'s sitting right in front of us','xec1',0.1,(t,l,s)=>{dim(.08);});
S('Start on Velyka Zhytomyrska Street in central Kyiv',[30.52,50.45,10.4,10.8],(t,l,s)=>{pin9(P9.kyiv,'VELYKA ZHYTOMYRSKA ST.',t,s.t0+.3,'#ff3b2f',{dy:-60});ring9(P9.kyiv,90,t,s.t0+.8,'#ff3b2f',{dash:[14,9]});if(t>s.t0+1.4){const [x,y]=pr(P9.kyiv);boom(x,y,t,s.t0+1.4);}},{sx:[[0,'whoosh_long',-20]]});
B('Shortly before noon on Friday, a blast ripped through a parked car','kp1',0.1,(t,l,s)=>{dim(.08);tag('1 · KYIV',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('parked car near embassies,','kp2',0.1,(t,l,s)=>{dim(.08);});
B('shattering windows across the block.','kt3',0.1,(t,l,s)=>{dim(.08);});
B('Four people were killed and one was injured.','pp1',0.1,(t,l,s)=>{dim(.08);chip('4 KILLED · 1 INJURED',0,330,t,s.t0+0.4,C.red);});
B('Among the dead was Brigadier General Serhii Sirchenko,','pp2',0.1,(t,l,s)=>{dim(.08);chip('BRIG. GEN. SERHII SIRCHENKO · HERO OF UKRAINE',0,330,t,s.t0+0.4,C.amber);});
B('the title of Hero','ul2',0.1,(t,l,s)=>{dim(.08);});
B('Two other officers','pw8',0.1,(t,l,s)=>{dim(.08);});
B('Romaniuk — were also','pw7',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s security service, the SBU, is treating the blast','kt1',0.1,(t,l,s)=>{dim(.08);});
B('the blast as a','kt2',0.1,(t,l,s)=>{dim(.08);});
B('noting it has already uncovered twenty-three agent networks','pw9',0.1,(t,l,s)=>{dim(.08);chip('23 AGENT NETWORKS · ~100 PEOPLE THIS YEAR',0,330,t,s.t0+0.4,C.amber);});
B('involving nearly one hundred','ap2',0.1,(t,l,s)=>{dim(.08);});
B('Then came the trail uncovered by investigative outlet','vl1',0.1,(t,l,s)=>{dim(.08);});
B('by investigative outlet Slidstvo.','ap1',0.1,(t,l,s)=>{dim(.08);});
B('The Hyundai Santa Fe used in the bombing was registered in Ukraine','zb2',0.1,(t,l,s)=>{dim(.08);chip('REGISTERED 16 OCT',0,330,t,s.t0+0.4,C.amber);});
B('less than two months','zb3',0.1,(t,l,s)=>{dim(.08);});
B('According to the investigation, he had visited Russia','uk3',0.1,(t,l,s)=>{dim(.08);});
B('visited Russia and Russian-occupied','uk2',0.1,(t,l,s)=>{dim(.08);});
S('Law enforcement sources say he left Ukraine for Poland',[27.5,51.6,6.0,6.3],(t,l,s)=>{ua(t,s.t0);pl(t,s.t0+.1);liftId('112',t,s.t0+.2,'#ffffff',{h:6,fa:.35});mover('flagw_car',[P9.kyiv,[28.7,50.9],[26.0,51.0],P9.dor],t,s.t0+.6,3.2,'#ffd23c',{L:60});pin9(P9.dor,'POLISH BORDER',t,s.t0+3.6,NB,{dy:-55});if(t>s.t0+4)tagLbl('11 DEC · LEFT FOR POLAND',W/2,H-150,'#ffd23c',A(t,s.t0+4,.3));});
S('President Volodymyr Zelenskyy confirmed the suspect',[26.5,52.3,5.6,5.9],(t,l,s)=>{ua(t,s.t0-2);pl(t,s.t0-2);liftId('112',t,s.t0,'#ffffff',{h:6,fa:.45});neon([P9.kyiv,P9.dor],t,s.t0-2,1,'#ffd23c',{w:5});neon([P9.dor,[22.5,52.2],[24.0,53.2],P9.min],t,s.t0+.6,2.4,'#ff3b2f',{w:5,dash:[14,9]});pin9(P9.min,'BELARUS',t,s.t0+3,'#ff3b2f',{dy:-55});});
S('who had already slipped across the Polish border',[30,50,4,4],(t,l,s)=>stmt('img_ss_poland',null,'flag_pl','TVP WORLD','12 DEC 2026',t,s,C.cyan,{src:'TVP World · 12 DEC 2026'}));
S('And before the smoke even cleared, tragedy struck Zaporizhzhia.',[34.0,48.6,6.4,6.8],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1,{fa:.45});pin9(P9.zap,'ZAPORIZHZHIA',t,s.t0+.5,'#ff3b2f',{dy:-60});mover('flagw_drone',[[36.6,47.0],[35.8,47.5],P9.zap],t,s.t0+.9,1.8,'#ff3b2f',{L:60});if(t>s.t0+2.7){const [x,y]=pr(P9.zap);boom(x,y,t,s.t0+2.7);}},{sx:[[0,'whoosh_long',-20]]});
B('Two separate Russian attacks hit public transport vehicles','zo1',0.1,(t,l,s)=>{dim(.08);tag('2 · ZAPORIZHZHIA',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('vehicles — a minibus','zo2',0.1,(t,l,s)=>{dim(.08);});
B('and a municipal commuter bus.','yna4',0.1,(t,l,s)=>{dim(.08);});
S('By Saturday morning, Ukraine\'s State Emergency Service confirmed',[35.14,47.84,8.6,9.0],(t,l,s)=>{pin9(P9.zap,'ZAPORIZHZHIA',t,s.t0-2,'#ff3b2f',{dy:-60});ring9(P9.zap,100,t,s.t0+.3,'#ff3b2f',{w:7});if(t>s.t0+.8)tagLbl('27 KILLED · 50 WOUNDED',W/2,H-150,'#ff3b2f',A(t,s.t0+.8,.3));});
S('Zelenskyy called the attacks "absolutely insane"',[30,50,4,4],(t,l,s)=>stmt('img_ss_buses',null,'flag_ua','THE KYIV INDEPENDENT','11 DEC 2026',t,s,C.cyan,{src:'The Kyiv Independent · 11 DEC 2026'}));
B('saying repeated strikes hit close to the scene','zm4',0.1,(t,l,s)=>{dim(.08);});
B('even while rescuers were','zm5',0.1,(t,l,s)=>{dim(.08);});
B('That was the brutal reality on the ground on Friday.','yna11',0.1,(t,l,s)=>{dim(.08);});
B('on the ground on','yna5',0.1,(t,l,s)=>{dim(.08);});
S('And while emergency crews were still working in Zaporizhzhia',[-20,48,2.4,2.7],(t,l,s)=>{liftId('840',t,s.t0,NB,{h:8,fa:.55});ru(t,s.t0+.2,{fa:.55});neon([P9.was,[-30,62],[10,68],P9.mos],t,s.t0+.8,2.2,'#ffd23c',{w:6,dash:[16,10]});if(t>s.t0+3)tagLbl('45-MINUTE CALL · 7TH THIS YEAR',W/2,H-150,'#ffd23c',A(t,s.t0+3,.3));},{sx:[[0,'whoosh_long',-20]]});
B('When the call wrapped up, Trump announced','yna8',0.1,(t,l,s)=>{dim(.08);tag('3 · THE CALL',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Putin had agreed to','yna1',0.1,(t,l,s)=>{dim(.08);});
S('covering New Year and Orthodox Christmas',[30,50,4,4],(t,l,s)=>stmt('img_ss_truce',null,'flag_us','THE KYIV INDEPENDENT','11 DEC 2026',t,s,C.cyan,{src:'The Kyiv Independent · 11 DEC 2026'}));
S('Kremlin foreign policy aide Yuri Ushakov',[33,52,4.8,5.1],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1,{fa:.45});[0,1,2].forEach(i=>{mover('flagw_bus',[[37.3,52.0],[32.0,51.2]].map(p=>[p[0],p[1]-i*.8]),t,s.t0+.6+i*.4,3,'#39ff6a',{L:55});});if(t>s.t0+1.8)tagLbl('PRISONER SWAP · 15–16 DEC',W/2,H-150,'#39ff6a',A(t,s.t0+1.8,.3));});
B('Here is the twist that made diplomats look twice.','pw3',0.1,(t,l,s)=>{dim(.08);});
B('Ushakov didn\'t frame this as Putin bowing to American pressure.','pw4',0.1,(t,l,s)=>{dim(.08);});
B('Putin bowing to American','pw2',0.1,(t,l,s)=>{dim(.08);});
B('He told journalists it was Putin who proposed','bd4',0.1,(t,l,s)=>{dim(.08);});
B('both the holiday ceasefires','uk4',0.1,(t,l,s)=>{dim(.08);});
B('and that Trump immediately supported the idea.','pw6',2.44,(t,l,s)=>{dim(.08);});
B('In Kyiv, Zelenskyy welcomed the holiday truce','vl1',0.1,(t,l,s)=>{dim(.08);});
B('stop the war, saying','ap1',0.1,(t,l,s)=>{dim(.08);});
B('Still, nobody who has watched this conflict','pw1',0.1,(t,l,s)=>{dim(.08);});
B('five years takes a','ky2',0.1,(t,l,s)=>{dim(.08);});
B('If you want the clear, fact-checked breakdown','pw8',0.1,(t,l,s)=>{dim(.08);});
B('swap starts — and','pw6',0.1,(t,l,s)=>{dim(.08);});
B('hit subscribe right now so you don\'t miss it.','pw4',3.36,(t,l,s)=>{dim(.08);});
B('so you don\'t miss','pw2',3.36,(t,l,s)=>{dim(.08);});
B('Because if anyone thought Friday\'s phone call meant','yna11',0.1,(t,l,s)=>{dim(.08);tag('4 · FRIDAY NIGHT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('was cooling down, Friday','yna4',0.1,(t,l,s)=>{dim(.08);});
S('Between two o\'clock Friday afternoon and seven-thirty Saturday morning',[34.5,53.8,4.8,5.1],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});[[33.0,51.6],[34.5,51.0],[35.6,50.6],[36.5,50.3],[32.0,51.9]].forEach((f,i)=>mover('flagw_drone',[f,[(f[0]+37.6)/2,(f[1]+55.75)/2],P9.mos],t,s.t0+.4+i*.35,3.2,'#ffd23c',{L:50}));ring9(P9.mos,120,t,s.t0+3.4,'#ff3b2f',{dash:[16,10]});if(t>s.t0+3.6)tagLbl('"600+ DRONES" · SOBYANIN CLAIM',W/2,H-150,'#ffd23c',A(t,s.t0+3.6,.3));},{sx:[[0,'whoosh_long',-20]]});
S('Moscow Mayor Sergey Sobyanin claimed more than six hundred drones',[30,50,4,4],(t,l,s)=>stmt('img_q_drones',null,'flag_ru','SERGEY SOBYANIN','MAYOR OF MOSCOW',t,s,C.red,{src:'TASS · 12 DEC 2026'}));
S('Earlier Friday, three major Moscow airports',[37.65,55.55,8.6,8.9],(t,l,s)=>{[[P9.vnu,'VNUKOVO'],[P9.dom,'DOMODEDOVO'],[P9.zhu,'ZHUKOVSKY']].forEach(([p,n],i)=>{icon3('flagw_plane',p,80,t,s.t0+.3+i*.3);pin9(p,n,t,s.t0+.3+i*.3,'#ff3b2f',{dy:-55});});if(t>s.t0+1.6)tagLbl('FLIGHTS HALTED',W/2,H-150,'#ff3b2f',A(t,s.t0+1.6,.3));});
B('Now let\'s keep the facts straight:','vl1',3.6,(t,l,s)=>{dim(.08);});
B('Sobyanin\'s claim of over six hundred drones has not been independently verified.','yna10',2.0,(t,l,s)=>{dim(.08);chip('NOT INDEPENDENTLY VERIFIED',0,330,t,s.t0+0.4,C.amber);});
B('drones has not been','pp3',0.1,(t,l,s)=>{dim(.08);});
S('What Ukraine\'s General Staff did confirm',[32,56.5,4.6,4.9],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});liftId('233',t,s.t0+.2,NB,{h:6,fa:.5});mover('flagw_drone',[[31.0,51.2],[29.5,55.5],P9.usl],t,s.t0+.6,2.6,'#ffd23c',{L:55});icon3('flagw_refinery',P9.usl,90,t,s.t0+.4,{lab:'UST-LUGA',col:'#ffd23c'});if(t>s.t0+3.2){const [x,y]=pr(P9.usl);boom(x,y,t,s.t0+3.2);}});
B('Russia\'s Novatek-Ust-Luga oil refinery','ul3',0.1,(t,l,s)=>{dim(.08);});
S('On top of that, monitoring channels reported',[35.2,52.4,6.2,6.5],(t,l,s)=>{ua(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.45});mover('flagw_cruise',[[34.0,51.0],[35.1,52.4],P9.bol],t,s.t0+.4,2,'#ffd23c',{L:70});icon3('flagw_factory',P9.bol,80,t,s.t0+.2,{lab:'BOLKHOV PLANT',col:'#ffd23c'});if(t>s.t0+2.4){const [x,y]=pr(P9.bol);boom(x,y,t,s.t0+2.4);}if(t>s.t0+2.8)tagLbl('2ND NIGHT IN A ROW',W/2,H-150,'#ffd23c',A(t,s.t0+2.8,.3));});
B('alongside reports of strikes on chemical and power facilities','ul2',0.1,(t,l,s)=>{dim(.08);});
B('and power facilities across','ul3',4.16,(t,l,s)=>{dim(.08);});
B('On the surface, it looks like pure madness:','ydr3',0.1,(t,l,s)=>{dim(.08);});
B('proposing a holiday truce by day','pt2',0.1,(t,l,s)=>{dim(.08);});
B('and drones tear toward','pt3',0.1,(t,l,s)=>{dim(.08);});
B('In reality, it is cold wartime math.','yna4',2.62,(t,l,s)=>{dim(.08);});
B('is cold wartime math.','yna11',2.75,(t,l,s)=>{dim(.08);});
B('Neither ceasefire has started yet.','yna5',2.75,(t,l,s)=>{dim(.08);});
B('Every day between now and New Year is a race','yna5',0.1,(t,l,s)=>{dim(.08);});
B('to inflict maximum damage','yna8',0.1,(t,l,s)=>{dim(.08);});
B('Which brings us to the biggest question of the entire week.','ky4',0.1,(t,l,s)=>{dim(.08);tag('5 · WHY FRIDAY?',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('biggest question of the','ap1',3.6,(t,l,s)=>{dim(.08);});
B('Why did Vladimir Putin choose Friday','pu2',0.1,(t,l,s)=>{dim(.08);});
B('— to pick up','pu1',0.1,(t,l,s)=>{dim(.08);});
S('Step back from the front line for ten seconds',[-25,48,2.4,2.7],(t,l,s)=>{liftId('840',t,s.t0,NB,{h:8,fa:.55});['056','276','250','380','724','616'].forEach((id,i)=>liftId(id,t,s.t0+.3+i*.1,NB,{h:6,fa:.5}));ru(t,s.t0+.6,{fa:.45});ring9(P9.was,60,t,s.t0+1.2,'#ffffff',{w:6});ring9(P9.bru,60,t,s.t0+1.5,NB,{w:6});},{sx:[[0,'whoosh_long',-20]]});
B('Because two major pillars of Kremlin leverage quietly vanished.','xcapb2',0.1,(t,l,s)=>{dim(.08);});
B('First, look at Washington.','xcapb3',0.1,(t,l,s)=>{dim(.08);});
B('All week, a midnight Friday funding deadline threatened','xcap1',0.1,(t,l,s)=>{dim(.08);});
B('Friday evening, just hours before the clock ran out,','sn2',0.1,(t,l,s)=>{dim(.08);});
B('ran out, the U.S.','xcap2',0.1,(t,l,s)=>{dim(.08);});
S('By an overwhelming bipartisan vote, senators passed',[30,50,4,4],(t,l,s)=>stmt('img_ss_senate',null,'flag_us','NPR','11 DEC 2026',t,s,C.cyan,{src:'NPR · 11 DEC 2026'}));
B('And Congress returns next week to take up its annual defense bills.','xcap2',3.95,(t,l,s)=>{dim(.08);});
B('Washington did not blink.','xcap3',0.1,(t,l,s)=>{dim(.08);});
B('Second, look at Brussels.','xec2',0.1,(t,l,s)=>{dim(.08);});
S('On that exact same Friday, European Union ambassadors agreed',[18,52,3.8,4.1],(t,l,s)=>{['056','276','250','380','724','616','620','528','040','203','300','348','642','100','752','246','208','372','233','428','440','703','705','191','470','196','442'].forEach((id,i)=>liftId(id,t,s.t0+i*.04,NB,{h:6,fa:.55}));ru(t,s.t0+.8,{fa:.55});pin9(P9.bru,'BRUSSELS',t,s.t0+.6,'#ffd23c',{dy:-55});if(t>s.t0+1.4)tagLbl('22ND SANCTIONS PACKAGE',W/2,H-150,'#ffd23c',A(t,s.t0+1.4,.3));});
B('It takes direct aim at Russia\'s war economy,','xec1',0.1,(t,l,s)=>{dim(.08);});
B('channels, targets Russian propaganda','xec1',0.1,(t,l,s)=>{dim(.08);});
B('But the real hammer wasn\'t just the new restrictions','ev1',0.1,(t,l,s)=>{dim(.08);});
B('EU member states agreed to extend all existing economic sanctions','xec3',0.1,(t,l,s)=>{dim(.08);chip('SANCTIONS EXTENDED · 36 MONTHS',0,330,t,s.t0+0.4,C.amber);});
B('existing economic sanctions against','xec3',4.53,(t,l,s)=>{dim(.08);});
S('European Commission President Ursula von der Leyen called it',[30,50,4,4],(t,l,s)=>stmt('img_ss_eu22',null,'flag_eu','URSULA VON DER LEYEN','PRESIDENT, EUROPEAN COMMISSION',t,s,C.cyan,{src:'Eunews · 11 DEC 2026'}));
B('Instead of giving the Kremlin a yearly opening','ev2',0.1,(t,l,s)=>{dim(.08);});
B('European fatigue, Brussels just','xcapb1',0.1,(t,l,s)=>{dim(.08);});
S('Put all four pieces on the same table',[-10,48,2.6,2.9],(t,l,s)=>{[[P9.kyiv,'CAR BOMB','#ffd500',{dy:70,dx:40}],[P9.mos,'DRONES','#ff3b2f',{dy:-60,dx:60}],[P9.was,'NO SHUTDOWN','#ffffff',{dy:-55}],[P9.bru,'3-YEAR SANCTIONS',NB,{dy:-60,dx:-150}]].forEach(([p,n,c,o],i)=>{ring9(p,50,t,s.t0+.3+i*.5,c,{w:6});pin9(p,n,t,s.t0+.3+i*.5,c,o);});},{sx:[[0,'whoosh_long',-20]]});
B('Washington avoided a shutdown.','xcapb2',5.44,(t,l,s)=>{dim(.08);});
B('Europe locked in sanctions for three years.','xec2',2.48,(t,l,s)=>{dim(.08);});
B('And the war is striking straight into both capitals','xcapb3',3.04,(t,l,s)=>{dim(.08);});
B('bomb on a central','uk1',0.1,(t,l,s)=>{dim(.08);});
B('Offering short holiday ceasefires lets Vladimir Putin look cooperative','xec2',0.1,(t,l,s)=>{dim(.08);});
B('Trump without giving up','un1',0.1,(t,l,s)=>{dim(.08);});
S('Everything now comes down to three hard markers',[-20,48,2.4,2.7],(t,l,s)=>{ua(t,s.t0,{fa:.5});ru(t,s.t0,{fa:.45});liftId('840',t,s.t0,NB,{h:8,fa:.5});[['NEXT WEEK · CONGRESS',P9.was,{dy:-55}],['15–16 DEC · SWAP',P9.kyiv,{dy:70,dx:40}],['NEW YEAR · TRUCE',P9.mos,{dy:-60,dx:60}]].forEach(([n,p,o],i)=>{ring9(p,55,t,s.t0+.5+i*.8,'#ffd23c',{w:6});pin9(p,n,t,s.t0+.5+i*.8,'#ffd23c',o);});});
B('Second, December fifteenth and sixteenth:','xcapb1',0.1,(t,l,s)=>{dim(.08);chip('15–16 DEC · PRISONER SWAP',0,330,t,s.t0+0.4,C.amber);});
B('test of whether Moscow','ki2',0.1,(t,l,s)=>{dim(.08);});
B('And third, New Year and Orthodox Christmas:','xcap1',0.1,(t,l,s)=>{dim(.08);chip('NEW YEAR · ORTHODOX CHRISTMAS TRUCE',0,330,t,s.t0+0.4,C.amber);});
B('holiday truce is a','ul1',0.1,(t,l,s)=>{dim(.08);});
B('This story is moving fast.','xec2',6.02,(t,l,s)=>{dim(.08);});
B('Subscribe to Northbound,','xcap2',0.1,(t,l,s)=>{dim(.08);});
