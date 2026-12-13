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
// ======================= NB24 MAPS =======================
const NB='#3d8bff',RUC='#ff2a1f';
Object.assign(P9,{kyiv:[30.52,50.45],vnov:[31.27,58.52],nmos:[38.29,54.01],bord:[34.4,51.9],mel:[35.37,46.85],zap:[35.14,47.84],sev:[33.52,44.60],kos:[37.71,48.53],ori:[35.79,47.57],ore:[36.08,52.97],mil:[40.36,48.92],sha:[32.48,54.33],hva:[34.02,45.11],dni:[35.05,48.46],khe:[32.62,46.64],bel:[20.46,44.82],bar:[20.26,44.65],krg:[20.91,44.01],osl:[10.75,59.91],trom:[18.96,69.65],mns:[27.56,53.90],ber:[13.40,52.52],kam:[142.47,43.47],sap:[141.35,43.06],kun:[145.90,44.05],tok:[139.69,35.69],vla:[131.89,43.12],mos:[37.62,55.75]});
(function(){const r=byId['643'],u=byId['804'];if(!r||!u||r._cf)return;const isC=p=>{let x=0,y=0;p[0].forEach(q=>{x+=q[0];y+=q[1];});x/=p[0].length;y/=p[0].length;return x>32.3&&x<36.8&&y>44.2&&y<46.3;};const RP=r.geometry.type==='Polygon'?[r.geometry.coordinates]:r.geometry.coordinates;const cr=RP.filter(isC);if(!cr.length)return;byId['643']={...r,_cf:1,geometry:{type:'MultiPolygon',coordinates:RP.filter(p=>!isC(p))}};const UP=u.geometry.type==='Polygon'?[u.geometry.coordinates]:u.geometry.coordinates;byId['804']={...u,geometry:{type:'MultiPolygon',coordinates:UP.concat(cr)}};})();
function ua(t,t0,o={}){liftId('804',t,t0,'#ffd500',{h:8,fa:o.fa??.55,lw:3});}
function ru(t,t0,o={}){liftId('643',t,t0,RUC,{h:10,fa:o.fa??.5,lw:3});}
function cty(id,t,t0,c,fa){liftId(id,t,t0,c,{h:8,fa:fa??.6,lw:3});}
const X=(t,l,s)=>{dim(0);};
// ---- HOOK ----
// ---- RUSSIA ----
// ---- SERBIA ----
// ---- NORWAY / BELARUS ----
// ---- JAPAN ----
// ---- CLOSE ----

Object.assign(V,{vf1:['foot/nb24/vf1.mp4','Veliky Novgorod, 11 Dec 2026 · Exilenova+ (Telegram)'],jt4:['foot/nb24/jt4.mp4','Type-25 hypersonic glide missile test (2025) · ATLA, Japan Ministry of Defense'],vn4:['foot/nb24/vn4.mp4','Veliky Novgorod, 11 Dec 2026 · Exilenova+ (Telegram)'],vn3:['foot/nb24/vn3.mp4','Veliky Novgorod, 11 Dec 2026 · Exilenova+ (Telegram)'],jt2:['foot/nb24/jt2.mp4','Type-25 hypersonic glide missile test (2025) · ATLA, Japan Ministry of Defense'],jt5:['foot/nb24/jt5.mp4','Type-25 hypersonic glide missile test (2025) · ATLA, Japan Ministry of Defense'],jt3:['foot/nb24/jt3.mp4','Type-25 hypersonic glide missile test (2025) · ATLA, Japan Ministry of Defense'],vn2:['foot/nb24/vn2.mp4','Veliky Novgorod, 11 Dec 2026 · Exilenova+ (Telegram)'],eb2:['foot/nb24/eb2.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb6:['foot/nb24/eb6.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb22:['foot/nb24/eb22.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb12:['foot/nb24/eb12.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb9:['foot/nb24/eb9.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb19:['foot/nb24/eb19.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb11:['foot/nb24/eb11.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],ec2:['foot/nb24/ec2.mp4','Barič, Serbia, night of 12 Dec 2026 · Ministry of Interior of Serbia'],is7:['foot/nb24/is7.mp4','Iskander launch (archive, 2016) · Russian Ministry of Defence'],is9:['foot/nb24/is9.mp4','Iskander launch (archive, 2016) · Russian Ministry of Defence'],is5:['foot/nb24/is5.mp4','Iskander launch (archive, 2016) · Russian Ministry of Defence'],is2:['foot/nb24/is2.mp4','Iskander launch (archive, 2016) · Russian Ministry of Defence'],ydr2:['foot/nb24/ydr2.mp4','Long-range drone unit, 2026 · Unmanned Systems Forces of Ukraine'],ydr3:['foot/nb24/ydr3.mp4','Long-range drone unit, 2026 · Unmanned Systems Forces of Ukraine'],yna4:['foot/nb24/yna4.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],yna11:['foot/nb24/yna11.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],vn1:['foot/nb24/vn1.mp4','Veliky Novgorod, 11 Dec 2026 · Exilenova+ (Telegram)'],is1:['foot/nb24/is1.mp4','Iskander launch (archive, 2016) · Russian Ministry of Defence'],is4:['foot/nb24/is4.mp4','Iskander launch (archive, 2016) · Russian Ministry of Defence'],is8:['foot/nb24/is8.mp4','Iskander launch (archive, 2016) · Russian Ministry of Defence'],is6:['foot/nb24/is6.mp4','Iskander launch (archive, 2016) · Russian Ministry of Defence'],kz1:['foot/nb24/kz1.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],kz8:['foot/nb24/kz8.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],vp1:['foot/nb24/vp1.mp4','Veliky Novgorod, 11 Dec 2026 · Exilenova+ (Telegram)'],yna10:['foot/nb24/yna10.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],yna1:['foot/nb24/yna1.mp4','Ukrainian air defence, 2026 · General Staff of the Armed Forces of Ukraine'],dc2:['foot/nb24/dc2.mp4','Long-range drone launch · 1st Separate Center, Unmanned Systems Forces'],zp1:['foot/nb24/zp1.mp4','Occupied Zaporizhzhia region (illustrative) · Russian-installed administration'],zp2:['foot/nb24/zp2.mp4','Occupied Zaporizhzhia region (illustrative) · Russian-installed administration'],sv3:['foot/nb24/sv3.mp4','Sevastopol, 10 Dec 2026 · Mikhail Razvozhayev (Telegram)'],sv2:['foot/nb24/sv2.mp4','Sevastopol, 10 Dec 2026 · Mikhail Razvozhayev (Telegram)'],sv1:['foot/nb24/sv1.mp4','Sevastopol, 10 Dec 2026 · Mikhail Razvozhayev (Telegram)'],is3:['foot/nb24/is3.mp4','Iskander launch (archive, 2016) · Russian Ministry of Defence'],kz9:['foot/nb24/kz9.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],sj1:['foot/nb24/sj1.mp4','Jet-powered Shahed intercepted, 23 Nov 2026 · 208th Anti-Aircraft Missile Brigade'],sj4:['foot/nb24/sj4.mp4','Jet-powered Shahed intercepted, 23 Nov 2026 · 208th Anti-Aircraft Missile Brigade'],sj2:['foot/nb24/sj2.mp4','Jet-powered Shahed intercepted, 23 Nov 2026 · 208th Anti-Aircraft Missile Brigade'],sj3:['foot/nb24/sj3.mp4','Jet-powered Shahed intercepted, 23 Nov 2026 · 208th Anti-Aircraft Missile Brigade'],sm3:['foot/nb24/sm3.mp4','Mobile fire group, 10 Dec 2026 · State Border Guard Service of Ukraine'],sp2:['foot/nb24/sp2.mp4','MANPADS crew, Dec 2026 · 121st Territorial Defence Brigade'],sd1:['foot/nb24/sd1.mp4','Dnipro, 13 Dec 2026 · Dnipro Operatyvnyi (Facebook)'],sd2:['foot/nb24/sd2.mp4','Dnipro, 13 Dec 2026 · Dnipro Operatyvnyi (Facebook)'],sd4:['foot/nb24/sd4.mp4','Dnipro, 13 Dec 2026 · Dnipro Operatyvnyi (Facebook)'],sd3:['foot/nb24/sd3.mp4','Dnipro, 13 Dec 2026 · Dnipro Operatyvnyi (Facebook)'],sm1:['foot/nb24/sm1.mp4','Mobile fire group, 10 Dec 2026 · State Border Guard Service of Ukraine'],sm2:['foot/nb24/sm2.mp4','Mobile fire group, 10 Dec 2026 · State Border Guard Service of Ukraine'],ed1:['foot/nb24/ed1.mp4','Barič, Serbia, 12 Dec 2026 · vlad089dronpro (YouTube)'],ed3:['foot/nb24/ed3.mp4','Barič, Serbia, 12 Dec 2026 · vlad089dronpro (YouTube)'],ed10:['foot/nb24/ed10.mp4','Barič, Serbia, 12 Dec 2026 · vlad089dronpro (YouTube)'],eb20:['foot/nb24/eb20.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb13:['foot/nb24/eb13.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],ed9:['foot/nb24/ed9.mp4','Barič, Serbia, 12 Dec 2026 · vlad089dronpro (YouTube)'],ed11:['foot/nb24/ed11.mp4','Barič, Serbia, 12 Dec 2026 · vlad089dronpro (YouTube)'],ed7:['foot/nb24/ed7.mp4','Barič, Serbia, 12 Dec 2026 · vlad089dronpro (YouTube)'],eb4:['foot/nb24/eb4.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb15:['foot/nb24/eb15.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb18:['foot/nb24/eb18.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb14:['foot/nb24/eb14.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb3:['foot/nb24/eb3.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb5:['foot/nb24/eb5.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb8:['foot/nb24/eb8.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],ec5:['foot/nb24/ec5.mp4','Barič, Serbia, night of 12 Dec 2026 · Ministry of Interior of Serbia'],ec6:['foot/nb24/ec6.mp4','Barič, Serbia, night of 12 Dec 2026 · Ministry of Interior of Serbia'],ec9:['foot/nb24/ec9.mp4','Barič, Serbia, night of 12 Dec 2026 · Ministry of Interior of Serbia'],ec7:['foot/nb24/ec7.mp4','Barič, Serbia, night of 12 Dec 2026 · Ministry of Interior of Serbia'],ec1:['foot/nb24/ec1.mp4','Barič, Serbia, night of 12 Dec 2026 · Ministry of Interior of Serbia'],eb16:['foot/nb24/eb16.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb17:['foot/nb24/eb17.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],zt3:['foot/nb24/zt3.mp4','Zastava TERVO, Kragujevac, 12 Dec 2026 · RTV'],zt9:['foot/nb24/zt9.mp4','Zastava TERVO, Kragujevac, 12 Dec 2026 · RTV'],zt2:['foot/nb24/zt2.mp4','Zastava TERVO, Kragujevac, 12 Dec 2026 · RTV'],zt1:['foot/nb24/zt1.mp4','Zastava TERVO, Kragujevac, 12 Dec 2026 · RTV'],zf1:['foot/nb24/zf1.mp4','Zastava TERVO, Kragujevac, 12 Dec 2026 · RTV'],zf3:['foot/nb24/zf3.mp4','Zastava TERVO, Kragujevac, 12 Dec 2026 · RTV'],zf2:['foot/nb24/zf2.mp4','Zastava TERVO, Kragujevac, 12 Dec 2026 · RTV'],ed6:['foot/nb24/ed6.mp4','Barič, Serbia, 12 Dec 2026 · vlad089dronpro (YouTube)'],ed4:['foot/nb24/ed4.mp4','Barič, Serbia, 12 Dec 2026 · vlad089dronpro (YouTube)'],ed8:['foot/nb24/ed8.mp4','Barič, Serbia, 12 Dec 2026 · vlad089dronpro (YouTube)'],ed2:['foot/nb24/ed2.mp4','Barič, Serbia, 12 Dec 2026 · vlad089dronpro (YouTube)'],eb1:['foot/nb24/eb1.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb10:['foot/nb24/eb10.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],em1:['foot/nb24/em1.mp4','Melkøya LNG, Hammerfest, Norway, 2026 · Equinor'],em5:['foot/nb24/em5.mp4','Melkøya LNG, Hammerfest, Norway, 2026 · Equinor'],em2:['foot/nb24/em2.mp4','Melkøya LNG, Hammerfest, Norway, 2026 · Equinor'],em3:['foot/nb24/em3.mp4','Melkøya LNG, Hammerfest, Norway, 2026 · Equinor'],em6:['foot/nb24/em6.mp4','Melkøya LNG, Hammerfest, Norway, 2026 · Equinor'],em4:['foot/nb24/em4.mp4','Melkøya LNG, Hammerfest, Norway, 2026 · Equinor'],em9:['foot/nb24/em9.mp4','Melkøya LNG, Hammerfest, Norway, 2026 · Equinor'],em8:['foot/nb24/em8.mp4','Melkøya LNG, Hammerfest, Norway, 2026 · Equinor'],eq2:['foot/nb24/eq2.mp4','Troll A platform, Norway, 2026 · Equinor'],eq5:['foot/nb24/eq5.mp4','Troll A platform, Norway, 2026 · Equinor'],eq7:['foot/nb24/eq7.mp4','Troll A platform, Norway, 2026 · Equinor'],eq6:['foot/nb24/eq6.mp4','Troll A platform, Norway, 2026 · Equinor'],eq4:['foot/nb24/eq4.mp4','Troll A platform, Norway, 2026 · Equinor'],em7:['foot/nb24/em7.mp4','Melkøya LNG, Hammerfest, Norway, 2026 · Equinor'],bw5:['foot/nb24/bw5.mp4','Bundeswehr recruits, 2026 · Bundeswehr'],pu1:['foot/nb24/pu1.mp4','Human Rights Council meeting, 11 Dec 2026 · kremlin.ru'],pu2:['foot/nb24/pu2.mp4','Human Rights Council meeting, 11 Dec 2026 · kremlin.ru'],bw1:['foot/nb24/bw1.mp4','Bundeswehr recruits, 2026 · Bundeswehr'],by1:['foot/nb24/by1.mp4','Belarus–Russia exercises, May 2026 · VoenTV Belarus'],bx6:['foot/nb24/bx6.mp4','Bundeswehr recruits, 2026 · Bundeswehr'],bw2:['foot/nb24/bw2.mp4','Bundeswehr recruits, 2026 · Bundeswehr'],bw4:['foot/nb24/bw4.mp4','Bundeswehr recruits, 2026 · Bundeswehr'],bw3:['foot/nb24/bw3.mp4','Bundeswehr recruits, 2026 · Bundeswehr'],bv3:['foot/nb24/bv3.mp4','Bundeswehr recruits, 2026 · Bundeswehr'],bz2:['foot/nb24/bz2.mp4','Center-2026 exercises, Belarus · VoenTV Belarus'],by3:['foot/nb24/by3.mp4','Belarus–Russia exercises, May 2026 · VoenTV Belarus'],es3:['foot/nb24/es3.mp4','Johan Sverdrup field, Norway, 2026 · Equinor'],bz5:['foot/nb24/bz5.mp4','Center-2026 exercises, Belarus · VoenTV Belarus'],bx2:['foot/nb24/bx2.mp4','Bundeswehr recruits, 2026 · Bundeswehr'],bx4:['foot/nb24/bx4.mp4','Bundeswehr recruits, 2026 · Bundeswehr'],bx1:['foot/nb24/bx1.mp4','Bundeswehr recruits, 2026 · Bundeswehr'],bx3:['foot/nb24/bx3.mp4','Bundeswehr recruits, 2026 · Bundeswehr'],bz4:['foot/nb24/bz4.mp4','Center-2026 exercises, Belarus · VoenTV Belarus'],bz1:['foot/nb24/bz1.mp4','Center-2026 exercises, Belarus · VoenTV Belarus'],ba8:['foot/nb24/ba8.mp4','Bastion coastal missiles, Kuril Islands (archive, 2021) · Russian Ministry of Defence'],jh4:['foot/nb24/jh4.mp4','Camp Kamifurano, Hokkaido, Dec 2026 · HTB Hokkaido News'],jh1:['foot/nb24/jh1.mp4','Camp Kamifurano, Hokkaido, Dec 2026 · HTB Hokkaido News'],jp1:['foot/nb24/jp1.mp4','Type-25 hypersonic glide missile test (2024) · Japan Ministry of Defense'],jp3:['foot/nb24/jp3.mp4','Type-25 hypersonic glide missile test (2024) · Japan Ministry of Defense'],ba7:['foot/nb24/ba7.mp4','Bastion coastal missiles, Kuril Islands (archive, 2021) · Russian Ministry of Defence'],ba2:['foot/nb24/ba2.mp4','Bastion coastal missiles, Kuril Islands (archive, 2021) · Russian Ministry of Defence'],bb5:['foot/nb24/bb5.mp4','Bastion coastal missiles, Pacific Fleet (archive, 2021) · Russian Ministry of Defence'],ba5:['foot/nb24/ba5.mp4','Bastion coastal missiles, Kuril Islands (archive, 2021) · Russian Ministry of Defence'],zk1:['foot/nb24/zk1.mp4','Maria Zakharova, 9 Dec 2026 · Russian Foreign Ministry'],ba6:['foot/nb24/ba6.mp4','Bastion coastal missiles, Kuril Islands (archive, 2021) · Russian Ministry of Defence'],bb1:['foot/nb24/bb1.mp4','Bastion coastal missiles, Pacific Fleet (archive, 2021) · Russian Ministry of Defence'],ba10:['foot/nb24/ba10.mp4','Bastion coastal missiles, Kuril Islands (archive, 2021) · Russian Ministry of Defence'],bb3:['foot/nb24/bb3.mp4','Bastion coastal missiles, Pacific Fleet (archive, 2021) · Russian Ministry of Defence'],bb2:['foot/nb24/bb2.mp4','Bastion coastal missiles, Pacific Fleet (archive, 2021) · Russian Ministry of Defence'],jc3:['foot/nb24/jc3.mp4','Rausu, Hokkaido, facing Kunashir · Japan Ministry of the Environment'],bb6:['foot/nb24/bb6.mp4','Bastion coastal missiles, Pacific Fleet (archive, 2021) · Russian Ministry of Defence'],bb4:['foot/nb24/bb4.mp4','Bastion coastal missiles, Pacific Fleet (archive, 2021) · Russian Ministry of Defence'],eb7:['foot/nb24/eb7.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],eb21:['foot/nb24/eb21.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],sn2:['foot/nb24/sn2.mp4','Night drone interception, Dec 2026 · 68th Jaeger Brigade'],sn5:['foot/nb24/sn5.mp4','Night drone interception, Dec 2026 · 68th Jaeger Brigade'],sn4:['foot/nb24/sn4.mp4','Night drone interception, Dec 2026 · 68th Jaeger Brigade'],eb23:['foot/nb24/eb23.mp4','Barič, Serbia, 12 Dec 2026 · Ministry of Interior of Serbia'],ba4:['foot/nb24/ba4.mp4','Bastion coastal missiles, Kuril Islands (archive, 2021) · Russian Ministry of Defence'],ba9:['foot/nb24/ba9.mp4','Bastion coastal missiles, Kuril Islands (archive, 2021) · Russian Ministry of Defence'],ba1:['foot/nb24/ba1.mp4','Bastion coastal missiles, Kuril Islands (archive, 2021) · Russian Ministry of Defence'],ba11:['foot/nb24/ba11.mp4','Bastion coastal missiles, Kuril Islands (archive, 2021) · Russian Ministry of Defence'],ba3:['foot/nb24/ba3.mp4','Bastion coastal missiles, Kuril Islands (archive, 2021) · Russian Ministry of Defence'],bb7:['foot/nb24/bb7.mp4','Bastion coastal missiles, Pacific Fleet (archive, 2021) · Russian Ministry of Defence'],bx5:['foot/nb24/bx5.mp4','Bundeswehr recruits, 2026 · Bundeswehr'],bb8:['foot/nb24/bb8.mp4','Bastion coastal missiles, Pacific Fleet (archive, 2021) · Russian Ministry of Defence'],kz4:['foot/nb24/kz4.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],ba12:['foot/nb24/ba12.mp4','Bastion coastal missiles, Kuril Islands (archive, 2021) · Russian Ministry of Defence'],kz10:['foot/nb24/kz10.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],kz12:['foot/nb24/kz12.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],kz6:['foot/nb24/kz6.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],kz3:['foot/nb24/kz3.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],kz7:['foot/nb24/kz7.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],kz11:['foot/nb24/kz11.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],kz2:['foot/nb24/kz2.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],kz13:['foot/nb24/kz13.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],kz5:['foot/nb24/kz5.mp4','MiG-31K with Kinzhal (archive, 2022) · Russian Ministry of Defence'],jp4:['foot/nb24/jp4.mp4','Type-25 hypersonic glide missile test (2024) · Japan Ministry of Defense'],jp5:['foot/nb24/jp5.mp4','Type-25 hypersonic glide missile test (2024) · Japan Ministry of Defense'],jp2:['foot/nb24/jp2.mp4','Type-25 hypersonic glide missile test (2024) · Japan Ministry of Defense']});
B('Ukraine hits deep inside Russia.','vf1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('Then Japan deploys hypersonic missiles.','jt4',0.1,(t,l,s)=>{dim(.08);});
S('Forget the diplomatic noise for a minute',[78,50,3.9,4.1],(t,l,s)=>{ru(t,s.t0,{fa:.4});ua(t,s.t0+.1);cty('688',t,s.t0+.3,NB);cty('578',t,s.t0+.5,NB);cty('392',t,s.t0+.7,'#ffffff',.55);[[P9.vnov,'RUSSIA'],[P9.bar,'SERBIA'],[P9.osl,'NORWAY'],[P9.kam,'JAPAN']].forEach(([p,n],i)=>{pin9(p,n,t,s.t0+1+i*.4,'#ffd23c',{dy:-55});ring9(p,40,t,s.t0+1.1+i*.4,'#ff3b2f',{w:5});});},{sx:[[0,'whoosh_long',-20]]});
S('Seven hundred kilometers behind the Russian border',[32.6,55.2,5.6,6.0],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});neon([P9.bord,P9.vnov],t,s.t0+.5,1.8,'#ffd23c',{w:6,dash:[16,10]});mover('flagw_drone',[P9.bord,P9.vnov],t,s.t0+.6,2.2,'#ffd23c',{L:55});if(t>s.t0+2.8){const [x,y]=pr(P9.vnov);boom(x,y,t,s.t0+2.8);}pin9(P9.vnov,'VELIKY NOVGOROD',t,s.t0+2.9,'#ff3b2f',{dy:-55});if(t>s.t0+1.4)tagLbl('~700 KM FROM THE BORDER',W/2,H-150,'#ffd23c',A(t,s.t0+1.4,.3));});
B('brains of moscow\'s deadliest ballistic','vn4',0.1,(t,l,s)=>{dim(.08);});
B('deadliest ballistic missiles. Thousands','vn3',0.1,(t,l,s)=>{dim(.08);});
B('Thousands of miles to the east, Japan activated','jt2',0.1,(t,l,s)=>{dim(.08);});
B('Japan activated new hypersonic','jt5',0.1,(t,l,s)=>{dim(.08);});
B('directly facing Russian territory,','jt3',0.1,(t,l,s)=>{dim(.08);});
B('immediate threat of retaliation','vn2',0.1,(t,l,s)=>{dim(.08);});
B('And right inside Europe, a massive chain of blasts','eb2',0.1,(t,l,s)=>{dim(.08);});
B('chain of blasts leveled','eb6',0.1,(t,l,s)=>{dim(.08);});
B('ammunition-explosives plant, injuring more','eb22',0.1,(t,l,s)=>{dim(.08);});
B('people — on the','eb12',0.1,(t,l,s)=>{dim(.08);});
B('day a second defense','eb9',0.1,(t,l,s)=>{dim(.08);});
B('and Norway stood up','eb19',0.1,(t,l,s)=>{dim(.08);});
B('intelligence unit to hunt','eb11',0.1,(t,l,s)=>{dim(.08);});
B('This isn\'t a conflict winding down.','ec2',0.1,(t,l,s)=>{dim(.08);});
B('It is a multi-front escalation stretching','is7',0.1,(t,l,s)=>{dim(.08);});
B('stretching from Scandinavia to','is9',0.1,(t,l,s)=>{dim(.08);});
B('deep into western Russia,','is5',0.1,(t,l,s)=>{dim(.08);});
B('all the way to','is2',0.1,(t,l,s)=>{dim(.08);});
B('Start inside Russia, because Ukraine just demonstrated','ydr2',0.1,(t,l,s)=>{dim(.08);tag('1 · DEEP INSIDE RUSSIA',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Ukraine just demonstrated how','ydr2',3.11,(t,l,s)=>{dim(.08);});
B('its deep-strike reach has','ydr3',0.1,(t,l,s)=>{dim(.08);});
S('In the city of Veliky Novgorod',[31.27,58.52,9.6,10.0],(t,l,s)=>{icon3('flagw_factory',P9.vnov,90,t,s.t0+.2,{lab:'OKB-PLANETA',col:'#ffd23c'});ring9(P9.vnov,80,t,s.t0+.6,'#ff3b2f',{dash:[14,9]});[0,0.7,1.4].forEach(d=>{if(t>s.t0+1.2+d){const [x,y]=pr([31.27+d*.004,58.52-d*.002]);boom(x,y,t,s.t0+1.2+d);}});if(t>s.t0+2.6)tagLbl('ISKANDER & KINZHAL ELECTRONICS',W/2,H-150,'#ffd23c',A(t,s.t0+2.6,.3));},{sx:[[0,'whoosh_long',-20]]});
B('a direct strike on the','yna4',0.1,(t,l,s)=>{dim(.08);});
B('the OKB-Planeta microelectronics plant,','yna11',0.1,(t,l,s)=>{dim(.08);});
S('triggering explosions and fire across the site.',[30,50,4,4],(t,l,s)=>stmt('img_ss_planeta',null,null,'','',t,s,C.amber,{src:'Ukrainska Pravda · 12 Dec 2026'}));
B('That target wasn\'t picked at random.','vn1',0.1,(t,l,s)=>{dim(.08);});
B('OKB-Planeta manufactures critical circuit boards','is1',0.1,(t,l,s)=>{dim(.08);});
B('boards and microelectronics used','is4',0.1,(t,l,s)=>{dim(.08);});
B('inside Russia\'s Iskander and','is8',0.1,(t,l,s)=>{dim(.08);});
B('Kinzhal ballistic missiles —','is6',0.1,(t,l,s)=>{dim(.08);});
B('the very weapons Moscow relies on','kz1',0.1,(t,l,s)=>{dim(.08);});
B('to punch through Ukrainian','kz8',0.1,(t,l,s)=>{dim(.08);});
B('And it wasn\'t an isolated hit.','vp1',0.1,(t,l,s)=>{dim(.08);});
S('Reports also pointed to Ukrainian strikes on the Azot chemical plant',[35.0,56.0,5.6,6.0],(t,l,s)=>{ua(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.4});pin9(P9.vnov,'VELIKY NOVGOROD',t,s.t0+.3,'#ff3b2f',{dy:-55});pin9(P9.nmos,'NOVOMOSKOVSK · AZOT',t,s.t0+.9,'#ff3b2f',{dy:55});pin9(P9.mos,'MOSCOW',t,s.t0+.5,'#ffffff',{dy:-55});if(t>s.t0+1.2){const [x,y]=pr(P9.nmos);boom(x,y,t,s.t0+1.2);}});
B('for explosives continuing a relentless','yna10',0.1,(t,l,s)=>{dim(.08);});
B('a relentless campaign against','yna1',0.1,(t,l,s)=>{dim(.08);});
B('against Russia\'s rear-area infrastructure.','dc2',0.1,(t,l,s)=>{dim(.08);});
B('Look at the ripple effect across southern occupied Ukraine.','zp1',0.1,(t,l,s)=>{dim(.08);});
B('effect across southern occupied','zp2',0.1,(t,l,s)=>{dim(.08);});
S('Ukrainian intermediate-range strikes have battered Russian supply routes',[35.4,46.9,7.0,7.4],(t,l,s)=>{ua(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.35});neon([[37.8,47.1],[36.4,46.95],P9.mel,[34.2,46.2],[33.6,45.3]],t,s.t0+.4,2,RUC,{w:6});[[36.4,46.95],P9.mel,[34.2,46.2]].forEach((p,i)=>{if(t>s.t0+1.6+i*.5){const [x,y]=pr(p);boom(x,y,t,s.t0+1.6+i*.5);}});pin9(P9.mel,'MELITOPOL',t,s.t0+.8,'#ffffff',{dy:-55});if(t>s.t0+3)tagLbl('DAILY CURFEW',W/2,H-150,'#ff3b2f',A(t,s.t0+3,.3));});
B('zaporizhzhia yevgeny balitsky was forced','sv3',0.1,(t,l,s)=>{dim(.08);});
B('to impose a daily','sv2',0.1,(t,l,s)=>{dim(.08);});
S('Further south in Crimea',[33.7,44.7,8.4,8.8],(t,l,s)=>{pin9(P9.sev,'SEVASTOPOL',t,s.t0+.3,'#ffffff',{dy:-55});[[33.40,44.62],[33.60,44.55],[33.53,44.66]].forEach((p,i)=>ring9(p,50,t,s.t0+.8+i*.3,RUC,{dash:[10,8]}));mover('flagw_drone',[[32.6,44.2],P9.sev],t,s.t0+.6,2.4,'#ffd23c',{L:55});if(t>s.t0+2.2)tagLbl('NEW COUNTER-DRONE UNIT',W/2,H-150,'#ff3b2f',A(t,s.t0+2.2,.3));});
S('Even pro-war Russian military bloggers acknowledged',[36.8,48.1,7.2,7.6],(t,l,s)=>{ua(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.35});[[P9.kos,'KOSTYANTYNIVKA'],[P9.ori,'ORIKHIV']].forEach(([p,n],i)=>{pin9(p,n,t,s.t0+.4+i*.6,'#ffd500',{dy:-55});neon([[p[0]-.05,p[1]-.12],[p[0]+.02,p[1]+.03]],t,s.t0+1+i*.6,1,'#ffd500',{w:7});});if(t>s.t0+2.2)tagLbl('SLOW UKRAINIAN ADVANCES',W/2,H-150,'#ffd500',A(t,s.t0+2.2,.3));});
B('northern kostyantynivka while pushing forward','sv1',0.1,(t,l,s)=>{dim(.08);});
B('pushing forward near Orikhiv','is3',0.1,(t,l,s)=>{dim(.08);});
B('Orikhiv in western Zaporizhzhia.','kz9',0.1,(t,l,s)=>{dim(.08);});
B('Moscow answered with speed and volume.','sj1',0.1,(t,l,s)=>{dim(.08);tag('2 · RUSSIA HITS BACK',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('Overnight, Russia launched one hundred five Shahed drones at Ukraine',[34.5,50.0,5.0,5.3],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});[[P9.ore,P9.kyiv],[P9.mil,P9.dni],[P9.sha,[31.3,51.5]],[P9.hva,P9.khe]].forEach(([a,b],i)=>{pin9(a,['ORYOL','MILLEROVO','SHATALOVO','HVARDIISKE'][i],t,s.t0+.3+i*.3,RUC,{dy:-50});mover('flagw_drone',[a,b],t,s.t0+.8+i*.3,2.6,RUC,{L:50});});if(t>s.t0+1.5)tagLbl('105 SHAHEDS · 98 JET-POWERED · 80 DOWNED',W/2,H-150,'#ffd23c',A(t,s.t0+1.5,.3));},{sx:[[0,'whoosh_long',-20]]});
B('that number ninety eight of','sj4',0.1,(t,l,s)=>{dim(.08);});
B('Ninety-eight of those drones were jet-powered models','sj2',0.1,(t,l,s)=>{dim(.08);});
B('jet-powered models, faster and','sj3',0.1,(t,l,s)=>{dim(.08);});
B('harder for mobile air-defense','sm3',0.1,(t,l,s)=>{dim(.08);});
B('to track than older','sp2',0.1,(t,l,s)=>{dim(.08);});
S('Ukrainian defenses shot down eighty of them',[30,50,4,4],(t,l,s)=>stmt('img_ss_shaheds',null,null,'','',t,s,C.cyan,{src:'Ukrinform · 13 Dec 2026'}));
B('transport and energy infrastructure','sd1',0.1,(t,l,s)=>{dim(.08);});
B('the Dnipropetrovsk region, while','sd2',0.1,(t,l,s)=>{dim(.08);});
B('warned that Russian attacks','sd4',0.1,(t,l,s)=>{dim(.08);});
B('Kherson have surged by','sd3',0.1,(t,l,s)=>{dim(.08);});
B('Both armies are hammering industrial lifelines','sm1',0.1,(t,l,s)=>{dim(.08);});
B('lifelines, logistics corridors, and','sm2',0.1,(t,l,s)=>{dim(.08);});
B('as if preparing for','sj4',0.1,(t,l,s)=>{dim(.08);});
B('long, grinding fight deep','yna10',0.1,(t,l,s)=>{dim(.08);});
B('Now shift your eyes west','ed1',0.1,(t,l,s)=>{dim(.08);tag('3 · EXPLOSIONS IN SERBIA',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('— because the violence','ed3',0.1,(t,l,s)=>{dim(.08);});
B('staying inside Russia and','ed10',0.1,(t,l,s)=>{dim(.08);});
S('In the town of Baric, just outside Belgrade',[20.38,44.73,9.0,9.4],(t,l,s)=>{pin9(P9.bel,'BELGRADE',t,s.t0+.3,'#ffffff',{dy:-55});icon3('flagw_factory',P9.bar,90,t,s.t0+.6,{lab:'PRVA ISKRA · BARIČ',col:'#ffd23c'});[0,.5,1,1.5].forEach(d=>{if(t>s.t0+1.4+d){const [x,y]=pr([20.26+d*.004,44.65]);boom(x,y,t,s.t0+1.4+d);}});ring9(P9.bar,120,t,s.t0+2.2,'#ff3b2f',{w:6});},{sx:[[0,'whoosh_long',-20]]});
B('through the prva iskra defense','eb20',0.1,(t,l,s)=>{dim(.08);});
B('Iskra defense explosives factory.','eb13',0.1,(t,l,s)=>{dim(.08);});
B('Satellite imagery taken afterward told the whole story','ed9',0.1,(t,l,s)=>{dim(.08);});
B('told the whole story:','ed11',0.1,(t,l,s)=>{dim(.08);});
B('the facility was completely','ed7',0.1,(t,l,s)=>{dim(.08);});
B('This wasn\'t some peripheral warehouse.','eb4',0.1,(t,l,s)=>{dim(.08);});
B('Prva Iskra produced military-grade TNT','eb15',0.1,(t,l,s)=>{dim(.08);});
B('TNT, RDX, and HMX','eb18',0.1,(t,l,s)=>{dim(.08);});
B('the core high explosives','eb14',0.1,(t,l,s)=>{dim(.08);});
B('packed into artillery shells','eb3',0.1,(t,l,s)=>{dim(.08);});
B('battlefield munitions across the','eb5',0.1,(t,l,s)=>{dim(.08);});
B('The human toll was staggering.','eb8',0.1,(t,l,s)=>{dim(.08);});
B('At least eleven people were killed','ec5',0.1,(t,l,s)=>{dim(.08);});
B('and more than sixteen','ec6',0.1,(t,l,s)=>{dim(.08);});
B('as shockwaves tore through','ec9',0.1,(t,l,s)=>{dim(.08);});
B('And then came the twist','ec7',0.1,(t,l,s)=>{dim(.08);});
B('sent chills through European','ec1',0.1,(t,l,s)=>{dim(.08);});
S('On that exact same day, fire broke out at a second Serbian defense facility',[20.6,44.35,7.8,8.2],(t,l,s)=>{cty('688',t,s.t0,NB,.35);pin9(P9.bar,'PRVA ISKRA · BLAST',t,s.t0+.3,'#ff3b2f',{dy:-55});pin9(P9.krg,'ZASTAVA TERVO · FIRE',t,s.t0+.9,'#ff3b2f',{dy:55});neon([P9.bar,P9.krg],t,s.t0+1.3,1.2,'#ffffff',{w:4,dash:[10,8]});if(t>s.t0+1.2){const [x,y]=pr(P9.krg);boom(x,y,t,s.t0+1.2);}if(t>s.t0+2.4)tagLbl('SAME DAY · 12 DEC',W/2,H-150,'#ffd23c',A(t,s.t0+2.4,.3));});
B('a factory manufacturing armored military','eb16',0.1,(t,l,s)=>{dim(.08);});
B('armored military vehicles. Could','eb17',0.1,(t,l,s)=>{dim(.08);});
B('Could two major defense plants inside the same country','zt3',0.1,(t,l,s)=>{dim(.08);});
B('inside the same country','zt9',0.1,(t,l,s)=>{dim(.08);});
B('catastrophic incidents on the','zt2',0.1,(t,l,s)=>{dim(.08);});
B('same day by sheer','zt1',0.1,(t,l,s)=>{dim(.08);});
B('Investigators haven\'t released a final verdict yet','zf1',0.1,(t,l,s)=>{dim(.08);});
B('and no perpetrator has','zf3',0.1,(t,l,s)=>{dim(.08);});
S('Still, Serbia\'s acting Defense Minister',[30,50,4,4],(t,l,s)=>stmt('img_ss_sabotage',null,null,'','',t,s,C.amber,{src:'Kyiv Post · 12 Dec 2026'}));
B('sabotage cannot be ruled out','zf2',0.1,(t,l,s)=>{dim(.08);});
B('As investigators sift through the wreckage in Serbia','ed6',0.1,(t,l,s)=>{dim(.08);});
B('in Serbia — and','ed4',0.1,(t,l,s)=>{dim(.08);});
B('covert sabotage networks are','ed8',0.1,(t,l,s)=>{dim(.08);});
B('Europe — hit subscribe','ed2',0.1,(t,l,s)=>{dim(.08);});
B('so you get the','eb1',0.1,(t,l,s)=>{dim(.08);});
B('breakdown the moment official','eb10',0.1,(t,l,s)=>{dim(.08);});
B('Because what happened in Serbia didn\'t unfold in isolation.','em1',0.1,(t,l,s)=>{dim(.08);tag('4 · NATO\'S HOME FRONT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Serbia didn\'t unfold in','em5',0.1,(t,l,s)=>{dim(.08);});
S('Look north to NATO\'s Arctic flank.',[18,65,4.2,4.5],(t,l,s)=>{cty('578',t,s.t0,NB,.6);ru(t,s.t0+.2,{fa:.35});pin9(P9.osl,'OSLO · PST',t,s.t0+.6,'#ffffff',{dy:-55});[[5.0,60.8],[3.2,58.9],[23.7,70.7],[18.96,69.65]].forEach((p,i)=>ring9(p,45,t,s.t0+1+i*.3,'#ff3b2f',{w:5}));if(t>s.t0+2.2)tagLbl('NEW COUNTER-SABOTAGE UNIT',W/2,H-150,'#ffd23c',A(t,s.t0+2.2,.3));},{sx:[[0,'whoosh_long',-20]]});
S('Norway\'s domestic intelligence agency, PST',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_pst',t,s,'PST announces new counter-sabotage unit, 11 Dec 2026 · PST');});
B('dedicated counter-sabotage unit','em2',0.1,(t,l,s)=>{dim(.08);});
B('The reason is stark','em3',0.1,(t,l,s)=>{dim(.08);});
B('intelligence discovered that Russia','em6',0.1,(t,l,s)=>{dim(.08);});
B('been actively trying to','em4',0.1,(t,l,s)=>{dim(.08);});
B('Norwegian citizens to carry','em9',0.1,(t,l,s)=>{dim(.08);});
B('sabotage operations inside their','em8',0.1,(t,l,s)=>{dim(.08);});
B('According to PST counterintelligence chief Inger Haugland','eq2',0.1,(t,l,s)=>{dim(.08);});
B('Inger Haugland, Russian intelligence','eq5',0.1,(t,l,s)=>{dim(.08);});
B('are reconnoitering sensitive sites','eq7',0.1,(t,l,s)=>{dim(.08);});
B('Norway with a single','eq6',0.1,(t,l,s)=>{dim(.08);});
B('objective — undermining European','eq4',0.1,(t,l,s)=>{dim(.08);});
B('for Ukraine and making','em7',0.1,(t,l,s)=>{dim(.08);});
B('nations feel vulnerable at','bw5',0.1,(t,l,s)=>{dim(.08);});
B('To be fair, Moscow flatly rejected the accusation','pu1',0.1,(t,l,s)=>{dim(.08);});
B('rejected the accusation, dismissing','pu2',0.1,(t,l,s)=>{dim(.08);});
B('claims as unfounded and','bw1',0.1,(t,l,s)=>{dim(.08);});
B('Yet across Europe, the timing couldn\'t be more uncomfortable.','by1',0.1,(t,l,s)=>{dim(.08);});
B('timing couldn\'t be more','bx6',0.1,(t,l,s)=>{dim(.08);});
B('While intelligence services warn of covert networks','bw2',0.1,(t,l,s)=>{dim(.08);});
B('of covert networks operating','bw4',0.1,(t,l,s)=>{dim(.08);});
B('NATO lines, Europe\'s own','bw3',0.1,(t,l,s)=>{dim(.08);});
B('buildup is hitting hard','bv3',0.1,(t,l,s)=>{dim(.08);});
B('A new German Defense Ministry survey just revealed','bz2',0.1,(t,l,s)=>{dim(.08);});
B('just revealed that more','by3',0.1,(t,l,s)=>{dim(.08);});
B('of potential young recruits','es3',0.1,(t,l,s)=>{dim(.08);});
B('in serving in the','bz5',0.1,(t,l,s)=>{dim(.08);});
B('even as Berlin tries to create','bx2',0.1,(t,l,s)=>{dim(.08);});
B('create one hundred fifty','bx4',0.1,(t,l,s)=>{dim(.08);});
B('and grow its army','bx1',0.1,(t,l,s)=>{dim(.08);});
B('hundred sixty thousand troops','bx3',0.1,(t,l,s)=>{dim(.08);});
S('Meanwhile, on NATO\'s eastern doorstep',[29,54,5.2,5.6],(t,l,s)=>{cty('112',t,s.t0,'#ffffff',.5);ru(t,s.t0+.1,{fa:.45});cty('616',t,s.t0+.2,NB,.45);cty('440',t,s.t0+.3,NB,.45);cty('428',t,s.t0+.35,NB,.45);pin9(P9.mns,'MINSK',t,s.t0+.6,'#ffffff',{dy:-55});neon([P9.mos,P9.mns],t,s.t0+1,1.4,RUC,{w:6,dash:[14,10]});if(t>s.t0+2)tagLbl('JOINT MILITARY LOGISTICS',W/2,H-150,'#ff3b2f',A(t,s.t0+2,.3));});
B('four twenty one approving a','bz4',0.1,(t,l,s)=>{dim(.08);});
S('approving a new agreement to lock in joint military logistics',[30,50,4,4],(t,l,s)=>stmt('img_ss_belarus',null,null,'','',t,s,C.red,{src:'Charter97 · 12 Dec 2026'}));
B('and medical support for Russian','bz1',0.1,(t,l,s)=>{dim(.08);});
S('And just when Moscow might think its pressure is squeezing Europe',[88,50,3.9,4.1],(t,l,s)=>{ru(t,s.t0,{fa:.45});cty('392',t,s.t0+.2,'#ffffff',.6);pin9(P9.mos,'MOSCOW',t,s.t0+.4,'#ffffff',{dy:-55});pin9(P9.kam,'HOKKAIDO',t,s.t0+.8,'#ffd23c',{dy:55});neon([P9.mos,[80,60],[120,56],P9.kam],t,s.t0+1,2,'#ffd23c',{w:5,dash:[16,10]});if(t>s.t0+2.4)tagLbl('~6,000 KM EAST',W/2,H-150,'#ffd23c',A(t,s.t0+2.4,.3));},{sx:[[0,'whoosh_long',-20]]});
S('Japan\'s Defense Ministry has officially deployed its new Type-25',[143,43.7,6.8,7.2],(t,l,s)=>{cty('392',t,s.t0,'#ffffff',.5);icon3('flagw_launcher_truck',P9.kam,90,t,s.t0+.4,{lab:'CAMP KAMIFURANO',col:'#ffd23c'});ring9(P9.kam,80,t,s.t0+.9,'#3d8bff',{w:6});if(t>s.t0+1.8)tagLbl('TYPE-25 HYPERSONIC GLIDE MISSILE',W/2,H-150,'#ffd23c',A(t,s.t0+1.8,.3));},{sx:[[0,'whoosh_long',-20]]});
B('kamifurano on hokkaido japan\'s northernmost','ba8',0.1,(t,l,s)=>{dim(.08);});
B('Pull up a map, and you immediately see why','jh4',0.1,(t,l,s)=>{dim(.08);tag('5 · JAPAN\'S HYPERSONICS',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('see why the Kremlin','jh1',0.1,(t,l,s)=>{dim(.08);});
S('Hokkaido sits directly across a narrow stretch of water',[144.6,44.4,6.4,6.8],(t,l,s)=>{cty('392',t,s.t0,'#ffffff',.45);ru(t,s.t0+.1,{fa:.5});pin9(P9.kun,'KUNASHIR',t,s.t0+.5,RUC,{dy:-55});pin9(P9.kam,'KAMIFURANO',t,s.t0+.9,'#ffd23c',{dy:55});neon([P9.kam,P9.kun],t,s.t0+1.4,1.4,'#ffd23c',{w:5,dash:[14,10]});if(t>s.t0+2.6)tagLbl('~200 KM',W/2,H-150,'#ffd23c',A(t,s.t0+2.6,.3));});
B('since the end of world','ba8',0.1,(t,l,s)=>{dim(.08);});
S('Moscow says the new launchers sit only about two hundred kilometers',[30,50,4,4],(t,l,s)=>stmt('img_ss_midru',null,null,'','',t,s,C.red,{src:'Russian Foreign Ministry · 8 Dec 2026'}));
B('Hypersonic glide weapons don\'t behave like conventional cruise missiles.','jp1',0.1,(t,l,s)=>{dim(.08);});
B('behave like conventional cruise','jp3',0.1,(t,l,s)=>{dim(.08);});
B('They travel at extreme speeds','ba7',0.1,(t,l,s)=>{dim(.08);});
B('speeds and maneuver mid-flight,','ba2',0.1,(t,l,s)=>{dim(.08);});
B('shrinking warning times and','bb5',0.1,(t,l,s)=>{dim(.08);});
B('complicating radar tracking and','ba5',0.1,(t,l,s)=>{dim(.08);});
B('Moscow wasted no time firing back rhetorically','zk1',0.1,(t,l,s)=>{dim(.08);});
B('firing back rhetorically, calling','ba6',0.1,(t,l,s)=>{dim(.08);});
B('Japan\'s deployment absolutely unacceptable','bb1',0.1,(t,l,s)=>{dim(.08);});
S('and warning of military countermeasures',[30,50,4,4],(t,l,s)=>stmt('img_ss_russiajp',null,null,'','',t,s,C.red,{src:'The Defense Post · 9 Dec 2026'}));
B('Think about the strategic bind','ba10',0.1,(t,l,s)=>{dim(.08);});
S('Russian air defenses are already stretched across western Russia',[88,50,3.9,4.1],(t,l,s)=>{ru(t,s.t0,{fa:.45});ua(t,s.t0+.1);[[P9.vnov,0],[P9.mos,.3],[P9.sev,.6],[P9.vla,1.2],[P9.kun,1.5]].forEach(([p,d])=>{icon3('flagw_radar_dish',p,55,t,s.t0+.5+d);ring9(p,45,t,s.t0+.6+d,RUC,{dash:[10,8]});});if(t>s.t0+2.4)tagLbl('STRETCHED FROM CRIMEA TO THE PACIFIC',W/2,H-150,'#ff3b2f',A(t,s.t0+2.4,.3));});
B('seven hundred kilometers inland while','bb3',0.1,(t,l,s)=>{dim(.08);});
B('defending refineries and missile','bb2',0.1,(t,l,s)=>{dim(.08);});
B('Now Tokyo has placed high-speed hypersonic strike capability','jc3',0.1,(t,l,s)=>{dim(.08);});
B('high-speed hypersonic strike capability','bb6',0.1,(t,l,s)=>{dim(.08);});
B('right on Russia\'s Pacific','bb4',0.1,(t,l,s)=>{dim(.08);});
S('Step back and put every piece of this map together.',[78,50,3.9,4.1],(t,l,s)=>{ru(t,s.t0,{fa:.4});ua(t,s.t0);cty('688',t,s.t0+.2,NB);cty('578',t,s.t0+.3,NB);cty('112',t,s.t0+.4,'#ffffff',.45);cty('392',t,s.t0+.5,'#ffffff',.55);[P9.vnov,P9.bar,P9.osl,P9.mns,P9.kam].forEach((p,i)=>ring9(p,40,t,s.t0+.8+i*.35,'#ff3b2f',{w:5}));});
B('Ukraine is hitting ballistic-missile electronics factories','vf1',3.3,(t,l,s)=>{dim(.08);});
B('ballistic-missile electronics factories seven','eb7',0.1,(t,l,s)=>{dim(.08);});
B('hundred kilometers inside Russia,','eb21',0.1,(t,l,s)=>{dim(.08);});
B('while Moscow floods Ukrainian skies','sn2',0.1,(t,l,s)=>{dim(.08);});
B('with nearly a hundred','sn5',0.1,(t,l,s)=>{dim(.08);});
B('drones in a single','sn4',0.1,(t,l,s)=>{dim(.08);});
B('Explosions have wiped out a major European explosives plant','eb23',0.1,(t,l,s)=>{dim(.08);});
B('explosives plant under the','ba4',0.1,(t,l,s)=>{dim(.08);});
B('sabotage probe, while Norway','ba9',0.1,(t,l,s)=>{dim(.08);});
B('unit to stop covert','ba1',0.1,(t,l,s)=>{dim(.08);});
B('And across the Pacific, Japan just locked hypersonic launchers','ba11',0.1,(t,l,s)=>{dim(.08);});
B('Japan just locked hypersonic','ba3',0.1,(t,l,s)=>{dim(.08);});
B('launchers onto Russia\'s eastern','bb7',0.1,(t,l,s)=>{dim(.08);});
B('Politicians can argue over microphones all week long.','pu2',3.39,(t,l,s)=>{dim(.08);});
B('microphones all week long.','pu1',3.39,(t,l,s)=>{dim(.08);});
B('On the ground, militaries and intelligence agencies','bx5',0.1,(t,l,s)=>{dim(.08);});
B('and intelligence agencies are','bb8',0.1,(t,l,s)=>{dim(.08);});
B('for a wider, sharper','kz4',0.1,(t,l,s)=>{dim(.08);});
B('Three hard flashpoints will tell us where this goes next.','ba12',0.1,(t,l,s)=>{dim(.08);tag('6 · WHAT TO WATCH',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('us where this goes','kz10',0.1,(t,l,s)=>{dim(.08);});
B('First, Serbia\'s official investigation','kz12',0.1,(t,l,s)=>{dim(.08);chip('1 · SERBIA\'S INVESTIGATION',0,330,t,s.t0+0.4,C.amber);});
B('watch whether security agencies','kz6',0.1,(t,l,s)=>{dim(.08);});
B('concrete evidence linking the','kz3',0.1,(t,l,s)=>{dim(.08);});
B('blasts and the Zastava','kz7',0.1,(t,l,s)=>{dim(.08);});
B('fire to an external','kz11',0.1,(t,l,s)=>{dim(.08);});
B('Second, Russia\'s missile tempo','kz2',0.1,(t,l,s)=>{dim(.08);chip('2 · RUSSIA\'S MISSILE TEMPO',0,330,t,s.t0+0.4,C.amber);});
B('watch whether the strike','kz13',0.1,(t,l,s)=>{dim(.08);});
B('in Veliky Novgorod actually','kz5',0.1,(t,l,s)=>{dim(.08);});
B('and Kinzhal production heading','is9',0.1,(t,l,s)=>{dim(.08);});
B('And third, Russia\'s Pacific response','bb1',0.1,(t,l,s)=>{dim(.08);chip('3 · RUSSIA\'S PACIFIC RESPONSE',0,330,t,s.t0+0.4,C.amber);});
B('watch what concrete military','bb5',0.1,(t,l,s)=>{dim(.08);});
B('moves toward the Kuril','bb3',0.1,(t,l,s)=>{dim(.08);});
B('answer Japan\'s hypersonic deployment','bb2',0.1,(t,l,s)=>{dim(.08);});
B('forces remain tied down','bb6',0.1,(t,l,s)=>{dim(.08);});
S('From Veliky Novgorod to Belgrade',[78,50,3.9,4.1],(t,l,s)=>{ru(t,s.t0,{fa:.4});ua(t,s.t0);[[P9.vnov,'VELIKY NOVGOROD'],[P9.bel,'BELGRADE'],[P9.osl,'OSLO'],[P9.kam,'HOKKAIDO']].forEach(([p,n],i)=>{pin9(p,n,t,s.t0+.4+i*.5,'#ffd23c',{dy:i%2?55:-55});});neon([P9.osl,P9.vnov,P9.bel],t,s.t0+.6,1.6,'#ff3b2f',{w:4,dash:[12,8]});neon([P9.vnov,[90,60],P9.kam],t,s.t0+1.6,1.6,'#ff3b2f',{w:4,dash:[12,8]});if(t>s.t0+3)tagLbl('THE WAR IS SPREADING',W/2,H-150,'#ff3b2f',A(t,s.t0+3,.3));},{sx:[[0,'whoosh_long',-20]]});
B('It\'s spreading.','eb13',3.09,(t,l,s)=>{dim(.08);});
B('This story is moving fast.','jp4',0.1,(t,l,s)=>{dim(.08);});
B('Subscribe to Northbound','jp5',0.1,(t,l,s)=>{dim(.08);});
B('you know what changed,','jp2',0.1,(t,l,s)=>{dim(.08);});
B('what it means for','yna10',3.13,(t,l,s)=>{dim(.08);});
