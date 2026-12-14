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
// ======================= NB25 MAPS — KALININGRAD AIRLIFT =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c';
Object.assign(P9,{khr:[20.59,54.89],chk:[20.40,54.77],spb:[30.31,59.94],ustl:[28.40,59.67],lov:[26.27,60.30],hel:[24.94,60.17],tal:[24.75,59.44],nar:[28.19,59.38],rig:[24.11,56.95],min:[27.56,53.90],kyiv:[30.52,50.45],lib:[19.2,33.4]});
const KROUTE=[P9.mos,[33.5,57.6],P9.spb,[27.4,59.85],[23.6,59.55],[20.6,58.3],[19.5,56.4],P9.khr];
function ru(t,t0,o={}){liftId('643',t,t0,RUC,{h:10,fa:o.fa??.5,lw:3});}
function ua(t,t0,o={}){liftId('804',t,t0,'#ffd500',{h:8,fa:o.fa??.5,lw:3});}
function nato(t,t0,ids,fa){(ids||['616','440','428','233','246','752','276','208']).forEach((id,i)=>liftId(id,t,t0+i*.08,NB,{h:8,fa:fa??.55,lw:3}));}
function kal(t,t0){liftKal(t,t0,{h:22});}
// ---- HOOK ----
// ---- PART 1 ----
// ---- PART 2 ----
// ---- PART 3 ----
// ---- CLOSE ----

Object.assign(V,{il1:['foot/nb25/il1.mp4','Il-76 landing (archive, 2019) · Russian Ministry of Defence'],il7:['foot/nb25/il7.mp4','Il-76 landing (archive, 2019) · Russian Ministry of Defence'],qs4:['foot/nb25/qs4.mp4','QRA scramble, Baltic Air Policing (archive, 2021) · Bundeswehr'],ld7:['foot/nb25/ld7.mp4','Il-76 loading airborne vehicles (archive, 2020) · Russian Ministry of Defence'],qn3:['foot/nb25/qn3.mp4','Baltic Air Policing (archive, 2024) · NATO Allied Air Command'],il9:['foot/nb25/il9.mp4','Il-76 landing (archive, 2019) · Russian Ministry of Defence'],il10:['foot/nb25/il10.mp4','Il-76 landing (archive, 2019) · Russian Ministry of Defence'],il8:['foot/nb25/il8.mp4','Il-76 landing (archive, 2019) · Russian Ministry of Defence'],kh4:['foot/nb25/kh4.mp4','Khrabrovo airport, Kaliningrad, Oct 2026 · Aviahub (YouTube)'],kh8:['foot/nb25/kh8.mp4','Khrabrovo airport, Kaliningrad, Oct 2026 · Aviahub (YouTube)'],is10:['foot/nb25/is10.mp4','Iskander-M, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],is9:['foot/nb25/is9.mp4','Iskander-M, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],is5:['foot/nb25/is5.mp4','Iskander-M, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],sa7:['foot/nb25/sa7.mp4','S-400, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],sa8:['foot/nb25/sa8.mp4','S-400, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],an2:['foot/nb25/an2.mp4','An-124 loading vehicles (archive, 2022) · Russian Ministry of Defence'],an4:['foot/nb25/an4.mp4','An-124 loading vehicles (archive, 2022) · Russian Ministry of Defence'],kh5:['foot/nb25/kh5.mp4','Khrabrovo airport, Kaliningrad, Oct 2026 · Aviahub (YouTube)'],kh6:['foot/nb25/kh6.mp4','Khrabrovo airport, Kaliningrad, Oct 2026 · Aviahub (YouTube)'],kh3:['foot/nb25/kh3.mp4','Khrabrovo airport, Kaliningrad, Oct 2026 · Aviahub (YouTube)'],bp1:['foot/nb25/bp1.mp4','Navy Day, Baltiysk (archive, 2020) · Russian Ministry of Defence'],bp2:['foot/nb25/bp2.mp4','Navy Day, Baltiysk (archive, 2020) · Russian Ministry of Defence'],sf1:['foot/nb25/sf1.mp4','Sparta II firefighting, 21–22 Nov 2026 · Exilenova+ (Telegram)'],sf2:['foot/nb25/sf2.mp4','Sparta II firefighting, 21–22 Nov 2026 · Exilenova+ (Telegram)'],sf3:['foot/nb25/sf3.mp4','Sparta II firefighting, 21–22 Nov 2026 · Exilenova+ (Telegram)'],km13:['foot/nb25/km13.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],km4:['foot/nb25/km4.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],fb5:['foot/nb25/fb5.mp4','Border troops exercise, Kainuu, Oct 2026 · Finnish Border Guard'],fb8:['foot/nb25/fb8.mp4','Border troops exercise, Kainuu, Oct 2026 · Finnish Border Guard'],il12:['foot/nb25/il12.mp4','Il-76 landing (archive, 2019) · Russian Ministry of Defence'],kh2:['foot/nb25/kh2.mp4','Khrabrovo airport, Kaliningrad, Oct 2026 · Aviahub (YouTube)'],kh9:['foot/nb25/kh9.mp4','Khrabrovo airport, Kaliningrad, Oct 2026 · Aviahub (YouTube)'],lb2:['foot/nb25/lb2.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],an5:['foot/nb25/an5.mp4','An-124 loading vehicles (archive, 2022) · Russian Ministry of Defence'],lb7:['foot/nb25/lb7.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],il11:['foot/nb25/il11.mp4','Il-76 landing (archive, 2019) · Russian Ministry of Defence'],lb15:['foot/nb25/lb15.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],lb1:['foot/nb25/lb1.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],an3:['foot/nb25/an3.mp4','An-124 loading vehicles (archive, 2022) · Russian Ministry of Defence'],an6:['foot/nb25/an6.mp4','An-124 loading vehicles (archive, 2022) · Russian Ministry of Defence'],sn4:['foot/nb25/sn4.mp4','Il-76 winter landing (archive, 2021) · Russian Ministry of Defence'],sn2:['foot/nb25/sn2.mp4','Il-76 winter landing (archive, 2021) · Russian Ministry of Defence'],sn3:['foot/nb25/sn3.mp4','Il-76 winter landing (archive, 2021) · Russian Ministry of Defence'],sn1:['foot/nb25/sn1.mp4','Il-76 winter landing (archive, 2021) · Russian Ministry of Defence'],il2:['foot/nb25/il2.mp4','Il-76 landing (archive, 2019) · Russian Ministry of Defence'],lb6:['foot/nb25/lb6.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],qn2:['foot/nb25/qn2.mp4','Baltic Air Policing (archive, 2024) · NATO Allied Air Command'],qn4:['foot/nb25/qn4.mp4','Baltic Air Policing (archive, 2024) · NATO Allied Air Command'],qe4:['foot/nb25/qe4.mp4','Eurofighters, Baltic Air Policing (archive, 2015) · Bundeswehr'],qe6:['foot/nb25/qe6.mp4','Eurofighters, Baltic Air Policing (archive, 2015) · Bundeswehr'],lb3:['foot/nb25/lb3.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],ld4:['foot/nb25/ld4.mp4','Il-76 loading airborne vehicles (archive, 2020) · Russian Ministry of Defence'],ld1:['foot/nb25/ld1.mp4','Il-76 loading airborne vehicles (archive, 2020) · Russian Ministry of Defence'],ld5:['foot/nb25/ld5.mp4','Il-76 loading airborne vehicles (archive, 2020) · Russian Ministry of Defence'],ar1:['foot/nb25/ar1.mp4','An-124 arrival, Moscow region (archive, 2022) · Russian Ministry of Defence'],pu1:['foot/nb25/pu1.mp4','Putin\'s year-end press conference, 10 Dec 2026 · kremlin.ru'],qs3:['foot/nb25/qs3.mp4','QRA scramble, Baltic Air Policing (archive, 2021) · Bundeswehr'],is7:['foot/nb25/is7.mp4','Iskander-M, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],is2:['foot/nb25/is2.mp4','Iskander-M, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],bp5:['foot/nb25/bp5.mp4','Navy Day, Baltiysk (archive, 2020) · Russian Ministry of Defence'],bp3:['foot/nb25/bp3.mp4','Navy Day, Baltiysk (archive, 2020) · Russian Ministry of Defence'],bs2:['foot/nb25/bs2.mp4','Baltic Fleet ships (archive, 2022) · Russian Ministry of Defence'],bs1:['foot/nb25/bs1.mp4','Baltic Fleet ships (archive, 2022) · Russian Ministry of Defence'],bs4:['foot/nb25/bs4.mp4','Baltic Fleet ships (archive, 2022) · Russian Ministry of Defence'],bs8:['foot/nb25/bs8.mp4','Baltic Fleet ships (archive, 2022) · Russian Ministry of Defence'],is8:['foot/nb25/is8.mp4','Iskander-M, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],il6:['foot/nb25/il6.mp4','Il-76 landing (archive, 2019) · Russian Ministry of Defence'],il3:['foot/nb25/il3.mp4','Il-76 landing (archive, 2019) · Russian Ministry of Defence'],lb4:['foot/nb25/lb4.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],ld9:['foot/nb25/ld9.mp4','Il-76 loading airborne vehicles (archive, 2020) · Russian Ministry of Defence'],qs1:['foot/nb25/qs1.mp4','QRA scramble, Baltic Air Policing (archive, 2021) · Bundeswehr'],lb10:['foot/nb25/lb10.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],lb9:['foot/nb25/lb9.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],lb12:['foot/nb25/lb12.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],lb13:['foot/nb25/lb13.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],an8:['foot/nb25/an8.mp4','An-124 loading vehicles (archive, 2022) · Russian Ministry of Defence'],lb8:['foot/nb25/lb8.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],an9:['foot/nb25/an9.mp4','An-124 loading vehicles (archive, 2022) · Russian Ministry of Defence'],an10:['foot/nb25/an10.mp4','An-124 loading vehicles (archive, 2022) · Russian Ministry of Defence'],an7:['foot/nb25/an7.mp4','An-124 loading vehicles (archive, 2022) · Russian Ministry of Defence'],lb5:['foot/nb25/lb5.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],qn1:['foot/nb25/qn1.mp4','Baltic Air Policing (archive, 2024) · NATO Allied Air Command'],ld6:['foot/nb25/ld6.mp4','Il-76 loading airborne vehicles (archive, 2020) · Russian Ministry of Defence'],sa3:['foot/nb25/sa3.mp4','S-400, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],sa9:['foot/nb25/sa9.mp4','S-400, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],qs2:['foot/nb25/qs2.mp4','QRA scramble, Baltic Air Policing (archive, 2021) · Bundeswehr'],il4:['foot/nb25/il4.mp4','Il-76 landing (archive, 2019) · Russian Ministry of Defence'],bp8:['foot/nb25/bp8.mp4','Navy Day, Baltiysk (archive, 2020) · Russian Ministry of Defence'],bp6:['foot/nb25/bp6.mp4','Navy Day, Baltiysk (archive, 2020) · Russian Ministry of Defence'],bs12:['foot/nb25/bs12.mp4','Baltic Fleet ships (archive, 2022) · Russian Ministry of Defence'],bs9:['foot/nb25/bs9.mp4','Baltic Fleet ships (archive, 2022) · Russian Ministry of Defence'],sf7:['foot/nb25/sf7.mp4','Sparta II firefighting, 21–22 Nov 2026 · Exilenova+ (Telegram)'],sf4:['foot/nb25/sf4.mp4','Sparta II firefighting, 21–22 Nov 2026 · Exilenova+ (Telegram)'],sf6:['foot/nb25/sf6.mp4','Sparta II firefighting, 21–22 Nov 2026 · Exilenova+ (Telegram)'],sf5:['foot/nb25/sf5.mp4','Sparta II firefighting, 21–22 Nov 2026 · Exilenova+ (Telegram)'],sa1:['foot/nb25/sa1.mp4','S-400, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],sa6:['foot/nb25/sa6.mp4','S-400, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],sr2:['foot/nb25/sr2.mp4','Kaliningrad, night of 21 Nov 2026 · ASTRA (Telegram)'],sr3:['foot/nb25/sr3.mp4','Kaliningrad, night of 21 Nov 2026 · ASTRA (Telegram)'],sr1:['foot/nb25/sr1.mp4','Kaliningrad, night of 21 Nov 2026 · ASTRA (Telegram)'],sp1:['foot/nb25/sp1.mp4','Sparta II on fire, Gulf of Finland, 21 Nov 2026 · Exilenova+ (Telegram)'],ze1:['foot/nb25/ze1.mp4','Volodymyr Zelensky, 10 Dec 2026 · Office of the President of Ukraine'],sp2:['foot/nb25/sp2.mp4','Sparta II on fire, Gulf of Finland, 21 Nov 2026 · Exilenova+ (Telegram)'],bk5:['foot/nb25/bk5.mp4','Baltic Fleet exercise (archive, 2019) · Russian Ministry of Defence'],bp9:['foot/nb25/bp9.mp4','Navy Day, Baltiysk (archive, 2020) · Russian Ministry of Defence'],bk10:['foot/nb25/bk10.mp4','Baltic Fleet exercise (archive, 2019) · Russian Ministry of Defence'],fr1:['foot/nb25/fr1.mp4','Rail ferry, Ust-Luga–Baltiysk line (2023) · Rosmorport'],ba8:['foot/nb25/ba8.mp4','Baltic Fleet naval aviation (archive, 2018) · Russian Ministry of Defence'],ba7:['foot/nb25/ba7.mp4','Baltic Fleet naval aviation (archive, 2018) · Russian Ministry of Defence'],ba2:['foot/nb25/ba2.mp4','Baltic Fleet naval aviation (archive, 2018) · Russian Ministry of Defence'],bk12:['foot/nb25/bk12.mp4','Baltic Fleet exercise (archive, 2019) · Russian Ministry of Defence'],bk6:['foot/nb25/bk6.mp4','Baltic Fleet exercise (archive, 2019) · Russian Ministry of Defence'],bk9:['foot/nb25/bk9.mp4','Baltic Fleet exercise (archive, 2019) · Russian Ministry of Defence'],bp10:['foot/nb25/bp10.mp4','Navy Day, Baltiysk (archive, 2020) · Russian Ministry of Defence'],ba5:['foot/nb25/ba5.mp4','Baltic Fleet naval aviation (archive, 2018) · Russian Ministry of Defence'],is3:['foot/nb25/is3.mp4','Iskander-M, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],is4:['foot/nb25/is4.mp4','Iskander-M, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],bp4:['foot/nb25/bp4.mp4','Navy Day, Baltiysk (archive, 2020) · Russian Ministry of Defence'],bp11:['foot/nb25/bp11.mp4','Navy Day, Baltiysk (archive, 2020) · Russian Ministry of Defence'],bs3:['foot/nb25/bs3.mp4','Baltic Fleet ships (archive, 2022) · Russian Ministry of Defence'],bs5:['foot/nb25/bs5.mp4','Baltic Fleet ships (archive, 2022) · Russian Ministry of Defence'],sb3:['foot/nb25/sb3.mp4','Sea Baby naval drone (illustrative, 2025) · Security Service of Ukraine'],sb4:['foot/nb25/sb4.mp4','Sea Baby naval drone (illustrative, 2025) · Security Service of Ukraine'],sb2:['foot/nb25/sb2.mp4','Sea Baby naval drone (illustrative, 2025) · Security Service of Ukraine'],sa5:['foot/nb25/sa5.mp4','S-400, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],sa4:['foot/nb25/sa4.mp4','S-400, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],sa2:['foot/nb25/sa2.mp4','S-400, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],kt10:['foot/nb25/kt10.mp4','T-72B3 tanks, Kaliningrad region (archive, 2019) · Russian Ministry of Defence'],kr2:['foot/nb25/kr2.mp4','Motor rifle exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],km2:['foot/nb25/km2.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],km5:['foot/nb25/km5.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],lt1:['foot/nb25/lt1.mp4','NASAMS (archive, 2023) · Lithuanian Armed Forces'],kr7:['foot/nb25/kr7.mp4','Motor rifle exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],kt4:['foot/nb25/kt4.mp4','T-72B3 tanks, Kaliningrad region (archive, 2019) · Russian Ministry of Defence'],kt2:['foot/nb25/kt2.mp4','T-72B3 tanks, Kaliningrad region (archive, 2019) · Russian Ministry of Defence'],eg2:['foot/nb25/eg2.mp4','NATO battlegroup in Estonia, Apr 2026 · NATO'],lt2:['foot/nb25/lt2.mp4','NASAMS (archive, 2023) · Lithuanian Armed Forces'],fo4:['foot/nb25/fo4.mp4','New field fortifications, Finland (2025) · Finnish Defence Forces'],fo5:['foot/nb25/fo5.mp4','New field fortifications, Finland (2025) · Finnish Defence Forces'],lz3:['foot/nb25/lz3.mp4','Latvian National Guard, Aug 2026 · Latvian Army'],lz1:['foot/nb25/lz1.mp4','Latvian National Guard, Aug 2026 · Latvian Army'],lz7:['foot/nb25/lz7.mp4','Latvian National Guard, Aug 2026 · Latvian Army'],km7:['foot/nb25/km7.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],km8:['foot/nb25/km8.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],lt5:['foot/nb25/lt5.mp4','NASAMS (archive, 2023) · Lithuanian Armed Forces'],lt3:['foot/nb25/lt3.mp4','NASAMS (archive, 2023) · Lithuanian Armed Forces'],km6:['foot/nb25/km6.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],ff3:['foot/nb25/ff3.mp4','Fortification tests, Finland (2025) · Finnish Defence Forces'],qe2:['foot/nb25/qe2.mp4','Eurofighters, Baltic Air Policing (archive, 2015) · Bundeswehr'],qe3:['foot/nb25/qe3.mp4','Eurofighters, Baltic Air Policing (archive, 2015) · Bundeswehr'],ff2:['foot/nb25/ff2.mp4','Fortification tests, Finland (2025) · Finnish Defence Forces'],km10:['foot/nb25/km10.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],km11:['foot/nb25/km11.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],km9:['foot/nb25/km9.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],fo9:['foot/nb25/fo9.mp4','New field fortifications, Finland (2025) · Finnish Defence Forces'],kt7:['foot/nb25/kt7.mp4','T-72B3 tanks, Kaliningrad region (archive, 2019) · Russian Ministry of Defence'],ff5:['foot/nb25/ff5.mp4','Fortification tests, Finland (2025) · Finnish Defence Forces'],ff1:['foot/nb25/ff1.mp4','Fortification tests, Finland (2025) · Finnish Defence Forces'],ff4:['foot/nb25/ff4.mp4','Fortification tests, Finland (2025) · Finnish Defence Forces'],kr3:['foot/nb25/kr3.mp4','Motor rifle exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],kr8:['foot/nb25/kr8.mp4','Motor rifle exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],lz6:['foot/nb25/lz6.mp4','Latvian National Guard, Aug 2026 · Latvian Army'],kr4:['foot/nb25/kr4.mp4','Motor rifle exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],fb4:['foot/nb25/fb4.mp4','Border troops exercise, Kainuu, Oct 2026 · Finnish Border Guard'],bp12:['foot/nb25/bp12.mp4','Navy Day, Baltiysk (archive, 2020) · Russian Ministry of Defence'],bp7:['foot/nb25/bp7.mp4','Navy Day, Baltiysk (archive, 2020) · Russian Ministry of Defence'],kt1:['foot/nb25/kt1.mp4','T-72B3 tanks, Kaliningrad region (archive, 2019) · Russian Ministry of Defence'],is1:['foot/nb25/is1.mp4','Iskander-M, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],is6:['foot/nb25/is6.mp4','Iskander-M, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],fb7:['foot/nb25/fb7.mp4','Border troops exercise, Kainuu, Oct 2026 · Finnish Border Guard'],fo8:['foot/nb25/fo8.mp4','New field fortifications, Finland (2025) · Finnish Defence Forces'],fo2:['foot/nb25/fo2.mp4','New field fortifications, Finland (2025) · Finnish Defence Forces'],fo7:['foot/nb25/fo7.mp4','New field fortifications, Finland (2025) · Finnish Defence Forces'],lz9:['foot/nb25/lz9.mp4','Latvian National Guard, Aug 2026 · Latvian Army'],kt6:['foot/nb25/kt6.mp4','T-72B3 tanks, Kaliningrad region (archive, 2019) · Russian Ministry of Defence'],fb11:['foot/nb25/fb11.mp4','Border troops exercise, Kainuu, Oct 2026 · Finnish Border Guard'],kt8:['foot/nb25/kt8.mp4','T-72B3 tanks, Kaliningrad region (archive, 2019) · Russian Ministry of Defence'],kr6:['foot/nb25/kr6.mp4','Motor rifle exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],fb3:['foot/nb25/fb3.mp4','Border troops exercise, Kainuu, Oct 2026 · Finnish Border Guard'],il5:['foot/nb25/il5.mp4','Il-76 landing (archive, 2019) · Russian Ministry of Defence'],lz4:['foot/nb25/lz4.mp4','Latvian National Guard, Aug 2026 · Latvian Army'],kt11:['foot/nb25/kt11.mp4','T-72B3 tanks, Kaliningrad region (archive, 2019) · Russian Ministry of Defence'],kr1:['foot/nb25/kr1.mp4','Motor rifle exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],km1:['foot/nb25/km1.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],nd2:['foot/nb25/nd2.mp4','Magura V5 naval drone (illustrative, 2024) · Defence Intelligence of Ukraine'],nd1:['foot/nb25/nd1.mp4','Magura V5 naval drone (illustrative, 2024) · Defence Intelligence of Ukraine'],is11:['foot/nb25/is11.mp4','Iskander-M, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],kt3:['foot/nb25/kt3.mp4','T-72B3 tanks, Kaliningrad region (archive, 2019) · Russian Ministry of Defence'],fb6:['foot/nb25/fb6.mp4','Border troops exercise, Kainuu, Oct 2026 · Finnish Border Guard'],fb9:['foot/nb25/fb9.mp4','Border troops exercise, Kainuu, Oct 2026 · Finnish Border Guard'],kr5:['foot/nb25/kr5.mp4','Motor rifle exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],lb11:['foot/nb25/lb11.mp4','Il-76 loading BMD-4M (archive, 2020) · Russian Ministry of Defence'],fb2:['foot/nb25/fb2.mp4','Border troops exercise, Kainuu, Oct 2026 · Finnish Border Guard'],ld10:['foot/nb25/ld10.mp4','Il-76 loading airborne vehicles (archive, 2020) · Russian Ministry of Defence'],km3:['foot/nb25/km3.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],kt5:['foot/nb25/kt5.mp4','T-72B3 tanks, Kaliningrad region (archive, 2019) · Russian Ministry of Defence'],ld3:['foot/nb25/ld3.mp4','Il-76 loading airborne vehicles (archive, 2020) · Russian Ministry of Defence'],ld2:['foot/nb25/ld2.mp4','Il-76 loading airborne vehicles (archive, 2020) · Russian Ministry of Defence'],km12:['foot/nb25/km12.mp4','Marines exercise, Kaliningrad region (archive, 2020) · Russian Ministry of Defence'],ld8:['foot/nb25/ld8.mp4','Il-76 loading airborne vehicles (archive, 2020) · Russian Ministry of Defence'],lz8:['foot/nb25/lz8.mp4','Latvian National Guard, Aug 2026 · Latvian Army'],bs7:['foot/nb25/bs7.mp4','Baltic Fleet ships (archive, 2022) · Russian Ministry of Defence'],bs11:['foot/nb25/bs11.mp4','Baltic Fleet ships (archive, 2022) · Russian Ministry of Defence'],bs6:['foot/nb25/bs6.mp4','Baltic Fleet ships (archive, 2022) · Russian Ministry of Defence'],bs10:['foot/nb25/bs10.mp4','Baltic Fleet ships (archive, 2022) · Russian Ministry of Defence'],fb1:['foot/nb25/fb1.mp4','Border troops exercise, Kainuu, Oct 2026 · Finnish Border Guard'],ld11:['foot/nb25/ld11.mp4','Il-76 loading airborne vehicles (archive, 2020) · Russian Ministry of Defence'],kt9:['foot/nb25/kt9.mp4','T-72B3 tanks, Kaliningrad region (archive, 2019) · Russian Ministry of Defence'],fb10:['foot/nb25/fb10.mp4','Border troops exercise, Kainuu, Oct 2026 · Finnish Border Guard']});
B('Record Russian Airlift Lands In Kaliningrad','il1',0.1,(t,l,s)=>{dim(.08);},{sx:[[0,'whoosh_long',-20]]});
B('in kaliningrad now','il7',0.1,(t,l,s)=>{dim(.08);});
B('Now NATO Jets Intercept.','qs4',0.1,(t,l,s)=>{dim(.08);});
S('In four days, at least sixteen heavy Russian transport planes landed in Kaliningrad',[25,56.8,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.4});nato(t,s.t0+.2,['616','440','428','233','246','752']);kal(t,s.t0+.6);bigLbl('KALININGRAD',P9.kal,t,s.t0+.9,{dy:80,size:46});[0,1.2,2.4].forEach(d=>mover('flagw_plane',KROUTE,t,s.t0+1.2+d,3.2,RUC,{L:70}));if(t>s.t0+2.2)tagLbl('16+ HEAVY TRANSPORTS · 9–12 DEC',W/2,H-150,YL,A(t,s.t0+2.2,.3));},{sx:[[0,'whoosh_long',-20]]});
B('enclave squeezed between poland and','ld7',0.1,(t,l,s)=>{dim(.08);});
B('lithuania both nato','qn3',0.1,(t,l,s)=>{dim(.08);});
B('On a single day, December ninth, six Ilyushin','il9',0.1,(t,l,s)=>{dim(.08);});
B('ninth six ilyushin','il10',0.1,(t,l,s)=>{dim(.08);});
B('transports touched down','il8',0.1,(t,l,s)=>{dim(.08);});
B('Open-source flight trackers say the previous record','kh4',0.1,(t,l,s)=>{dim(.08);});
B('for one day','kh8',0.1,(t,l,s)=>{dim(.08);});
S('That same day, NATO quick-reaction fighters scrambled',[21.2,57.6,5.6,6.0],(t,l,s)=>{nato(t,s.t0,['440','428','233','246','752','616']);kal(t,s.t0+.2);mover('flagw_plane',KROUTE.slice(3),t,s.t0+.3,3.4,RUC,{L:80});mover('flagw_fighter_jet',[[17.6,57.9],[19.9,58.2]],t,s.t0+1.2,1.6,NB,{L:70});mover('flagw_fighter_jet',[[23.4,57.1],[21.0,57.9]],t,s.t0+1.5,1.6,NB,{L:70});if(t>s.t0+2.6)tagLbl('2 RUSSIAN TRANSPORTS INTERCEPTED · 9 DEC',W/2,H-150,YL,A(t,s.t0+2.6,.3));});
B('And on the phone with Donald Trump, Vladimir Putin warned','is10',0.1,(t,l,s)=>{dim(.08);});
B('vladimir putin warned','is9',0.1,(t,l,s)=>{dim(.08);});
B('kaliningrad is threatened','is5',0.1,(t,l,s)=>{dim(.08);});
B('Russia will take "the harshest retaliatory measures."','sa7',0.1,(t,l,s)=>{dim(.08);});
B('retaliatory measures by','sa8',0.1,(t,l,s)=>{dim(.08);});
B('By the end of this video, you\'ll know how big this airlift really is','an2',0.1,(t,l,s)=>{dim(.08);});
B('how big this','an4',0.1,(t,l,s)=>{dim(.08);});
B('and the one line from the analysts tracking it','kh5',0.1,(t,l,s)=>{dim(.08);});
B('tracking it that','kh6',0.1,(t,l,s)=>{dim(.08);});
B('rather you didn\'t','kh3',0.1,(t,l,s)=>{dim(.08);});
B('You\'ll know why Kaliningrad suddenly feels threatened','bp1',0.1,(t,l,s)=>{dim(.08);});
B('suddenly feels threatened','bp2',0.1,(t,l,s)=>{dim(.08);});
B('and the burning cargo ship that set off air-raid sirens','sf1',0.1,(t,l,s)=>{dim(.08);});
B('off air raid','sf2',0.1,(t,l,s)=>{dim(.08);});
B('first time in','sf3',0.1,(t,l,s)=>{dim(.08);});
B('And you\'ll know the forty-thousand-soldier claim','km13',0.1,(t,l,s)=>{dim(.08);});
B('claim from ukraine\'s','km4',0.1,(t,l,s)=>{dim(.08);});
B('and the three moves NATO\'s Baltic states made','fb5',0.1,(t,l,s)=>{dim(.08);});
B('made in the','fb8',0.1,(t,l,s)=>{dim(.08);});
B('Let\'s start with the planes.','il12',0.1,(t,l,s)=>{dim(.08);tag('1 · THE AIRLIFT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('The flights were counted by open-source trackers','kh2',0.1,(t,l,s)=>{dim(.08);});
B('open source trackers','kh9',0.1,(t,l,s)=>{dim(.08);});
B('the rundradion monitoring','lb2',0.1,(t,l,s)=>{dim(.08);});
B('and Polish journalist','an5',0.1,(t,l,s)=>{dim(.08);});
B('vy par toe','lb7',0.1,(t,l,s)=>{dim(.08);});
B('Their numbers line up.','il11',0.1,(t,l,s)=>{dim(.08);});
S('Six Il-76s on December ninth.',[20.6,54.8,7.6,7.9],(t,l,s)=>{nato(t,s.t0,['616','440'],.5);kal(t,s.t0+.1);icon3('flagw_airbase',P9.khr,90,t,s.t0+.3,{lab:'KALININGRAD AIRFIELDS',col:YL});bars9([['OLD RECORD',3,'#8fa3b8'],['9 DEC',6,'#ff3b2f']],t,s.t0+.8,W-640,H-210,{bw:200,hmax:420});});
B('one of the largest cargo aircraft','lb15',0.1,(t,l,s)=>{dim(.08);});
B('in the world','lb1',0.1,(t,l,s)=>{dim(.08);});
B('By December twelfth, at least sixteen heavy transports had arrived.','an3',0.1,(t,l,s)=>{dim(.08);});
B('sixteen heavy transports','an6',0.1,(t,l,s)=>{dim(.08);});
B('According to Rundradion, that is the highest weekly level','sn4',0.1,(t,l,s)=>{dim(.08);});
B('the highest weekly','sn2',0.1,(t,l,s)=>{dim(.08);});
B('which go back to February twenty twenty-five.','sn3',0.1,(t,l,s)=>{dim(.08);});
B('twenty twenty five','sn1',0.1,(t,l,s)=>{dim(.08);});
S('And these flights don\'t take a short route.',[27,57.6,4.9,5.2],(t,l,s)=>{ru(t,s.t0,{fa:.45});nato(t,s.t0+.1);liftId('112',t,s.t0+.3,'#ffffff',{h:8,fa:.45});kal(t,s.t0+.5);pin9(P9.mos,'MOSCOW',t,s.t0+.6,'#ffffff',{dy:-55});neon(KROUTE,t,s.t0+1.0,2.6,RUC,{w:6});mover('flagw_plane',KROUTE,t,s.t0+1.0,2.6,RUC,{L:70});if(t>s.t0+3)tagLbl('ROUTE OVER THE BALTIC, ALONG NATO BORDERS',W/2,H-150,YL,A(t,s.t0+3,.3));});
B('nato\'s borders that is why','il2',0.1,(t,l,s)=>{dim(.08);});
B('interceptions on december','lb6',0.1,(t,l,s)=>{dim(.08);});
B('NATO jets got close enough to see the aircraft','qn2',0.1,(t,l,s)=>{dim(.08);});
B('to see the','qn4',0.1,(t,l,s)=>{dim(.08);});
B('a rare encounter with Russian heavy transports.','qe4',0.1,(t,l,s)=>{dim(.08);});
B('heavy transports now','qe6',0.1,(t,l,s)=>{dim(.08);});
B('Now pause and think about that.','lb3',0.1,(t,l,s)=>{dim(.08);});
B('Why would Moscow suddenly need this many cargo planes','ld4',0.1,(t,l,s)=>{dim(.08);chip('WHY NOW?',0,330,t,s.t0+0.4,C.amber);});
B('many cargo planes','ld1',0.1,(t,l,s)=>{dim(.08);});
B('piece of land','ld5',0.1,(t,l,s)=>{dim(.08);});
B('The answer came from Putin himself.','ar1',0.1,(t,l,s)=>{dim(.08);});
B('At his annual press conference on December tenth','pu1',0.1,(t,l,s)=>{dim(.08);});
B('december tenth he','qs3',0.1,(t,l,s)=>{dim(.08);});
B('"We will strengthen the military defence of Kaliningrad."','is7',0.1,(t,l,s)=>{dim(.08);});
B('of kaliningrad he','is2',0.1,(t,l,s)=>{dim(.08);});
B('He tied that to a transcript of a call','bp5',0.1,(t,l,s)=>{dim(.08);});
B('britain\'s prime minister','bp3',0.1,(t,l,s)=>{dim(.08);});
B('which London and Paris both call fake.','bs2',0.1,(t,l,s)=>{dim(.08);});
B('both call fake','bs1',0.1,(t,l,s)=>{dim(.08);});
B('We covered that story in an earlier video','bs4',0.1,(t,l,s)=>{dim(.08);});
B('so here\'s the','bs8',0.1,(t,l,s)=>{dim(.08);});
B('Putin used it as his reason.','is8',0.1,(t,l,s)=>{dim(.08);});
B('The planes started landing the day before he said it.','il6',0.1,(t,l,s)=>{dim(.08);});
B('before he said','il3',0.1,(t,l,s)=>{dim(.08);});
B('But here is the twist.','lb4',0.1,(t,l,s)=>{dim(.08);});
B('Not everyone tracking these flights sees an invasion force.','ld9',0.1,(t,l,s)=>{dim(.08);});
B('sees an invasion','qs1',0.1,(t,l,s)=>{dim(.08);});
B('One of the accounts that counts them, the Coffe Report,','lb10',0.1,(t,l,s)=>{dim(.08);});
B('the coffe report','lb9',0.1,(t,l,s)=>{dim(.08);});
S('warned that more airlift activity',[30,50,4,4],(t,l,s)=>stmt('img_ss_coffe',null,null,'','',t,s,C.amber,{src:'Coffe Report (X) · 13 Dec 2026'}));
B('To be clear: nobody outside Russia knows','lb12',0.1,(t,l,s)=>{dim(.08);});
B('what is inside','lb13',0.1,(t,l,s)=>{dim(.08);});
S('And the Institute for the Study of War sees a different purpose.',[30,50,4,4],(t,l,s)=>stmt('img_ss_isw',null,null,'','',t,s,C.cyan,{src:'ISW via Kyiv Post · 13 Dec 2026'}));
S('Its assessment: the Kremlin is raising Western fears on purpose',[25,51.5,4.4,4.7],(t,l,s)=>{ru(t,s.t0,{fa:.4});ua(t,s.t0+.1);nato(t,s.t0+.2,['616','440','428','233','276']);kal(t,s.t0+.3);[[19.5,52.2],[22.5,51.2],[13.4,52.5],[24.5,55.3]].forEach((p,i)=>icon3('flagw_radar_dish',p,70,t,s.t0+.7+i*.25));neon([[22.5,51.2],[27.5,50.0]],t,s.t0+1.9,1.0,'#ffd500',{w:5,dash:[14,10]});if(t>s.t0+2.4)tagLbl('ISW: AIR DEFENSE KEPT IN EUROPE, NOT UKRAINE',W/2,H-150,YL,A(t,s.t0+2.4,.3));});
B('down in europe this winter','an8',0.1,(t,l,s)=>{dim(.08);});
B('of going to','lb8',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the first answer.','an9',0.1,(t,l,s)=>{dim(.08);});
B('a record russian','an10',0.1,(t,l,s)=>{dim(.08);});
B('real and measurable','an7',0.1,(t,l,s)=>{dim(.08);});
B('but what it\'s carrying is unknown','lb5',0.1,(t,l,s)=>{dim(.08);});
B('and analysts warn the message may matter more','qn1',0.1,(t,l,s)=>{dim(.08);});
B('matter more than','ld6',0.1,(t,l,s)=>{dim(.08);});
B('This story is moving fast, and Kaliningrad could be','sa3',0.1,(t,l,s)=>{dim(.08);chip('SUBSCRIBE · NORTHBOUND',0,330,t,s.t0+0.4,C.red);});
B('could be the','sa9',0.1,(t,l,s)=>{dim(.08);});
B('Subscribe to Northbound, so you see it','qs2',0.1,(t,l,s)=>{dim(.08);});
B('the moment it','il4',0.1,(t,l,s)=>{dim(.08);});
B('And if you want to understand why Putin is talking about protecting Kaliningrad','bp8',0.1,(t,l,s)=>{dim(.08);tag('2 · WHY KALININGRAD',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('about protecting kaliningrad','bp6',0.1,(t,l,s)=>{dim(.08);});
B('look at what happened on the Baltic Sea three weeks ago.','bs12',0.1,(t,l,s)=>{dim(.08);});
B('sea three weeks','bs9',0.1,(t,l,s)=>{dim(.08);});
S('On November twenty-first, drones struck the Russian cargo ship Sparta II',[25.2,59.4,6.5,6.8],(t,l,s)=>{nato(t,s.t0,['246','233'],.55);ru(t,s.t0+.1,{fa:.45});pin9(P9.hel,'HELSINKI',t,s.t0+.3,'#ffffff',{dy:-55});neon([P9.ustl,[26.6,60.05],[24,59.75],[21.5,59.2]],t,s.t0+.6,1.8,'#ff3b2f',{w:5,dash:[14,10]});icon3('flagw_cargo_ship',P9.lov,80,t,s.t0+1.2,{lab:'SPARTA II',col:YL});const p=pr(P9.lov);boom(p[0],p[1],t,s.t0+1.8);if(t>s.t0+2.4)tagLbl('BOUND FOR KALININGRAD · 21 NOV',W/2,H-150,YL,A(t,s.t0+2.4,.3));},{sx:[[0,'whoosh_long',-20]]});
B('It was left burning and drifting into Finnish waters','sf7',0.1,(t,l,s)=>{dim(.08);});
B('into finnish waters','sf4',0.1,(t,l,s)=>{dim(.08);});
B('while Finland restricted air and sea traffic','sf6',0.1,(t,l,s)=>{dim(.08);});
B('traffic near its','sf5',0.1,(t,l,s)=>{dim(.08);});
S('That same day, air-raid sirens sounded in Kaliningrad itself',[20.3,54.75,8.8,9.2],(t,l,s)=>{nato(t,s.t0,['616','440'],.5);kal(t,s.t0+.1);pin9(P9.balt,'BALTIYSK · BALTIC FLEET',t,s.t0+.4,RUC,{dy:-60});[0,.5,1.0].forEach(d=>ring9(P9.kal,90+d*80,t,s.t0+1.0+d,'#ff3b2f',{dash:[12,8]}));if(t>s.t0+2.2)tagLbl('FIRST SIRENS OF THE WAR · 21 NOV',W/2,H-150,YL,A(t,s.t0+2.2,.3));});
B('Air defenses near the Baltic Fleet base','sa1',0.1,(t,l,s)=>{dim(.08);});
B('teesk were activated','sa6',0.1,(t,l,s)=>{dim(.08);});
B('Local officials first blamed "a suspicious object" from Lithuania.','sr2',0.1,(t,l,s)=>{dim(.08);});
B('object from lithuania','sr3',0.1,(t,l,s)=>{dim(.08);});
B('Then they said it was a drill.','sr1',0.1,(t,l,s)=>{dim(.08);});
S('The next day, off Libya',[16,38,4.4,4.7],(t,l,s)=>{liftId('434',t,s.t0,'#ffffff',{h:8,fa:.45});nato(t,s.t0+.1,['380','250'],.35);icon3('flagw_warship',P9.lib,80,t,s.t0+.6,{lab:'CORVETTE MERKURY',col:YL});if(t>s.t0+1.3)xmark(pr(P9.lib)[0],pr(P9.lib)[1],A(t,s.t0+1.3,.3),26);if(t>s.t0+2)tagLbl('UKRAINE\'S CLAIM · RUSSIA HAS NOT CONFIRMED',W/2,H-150,YL,A(t,s.t0+2,.3));});
B('out of kaliningrad\'s port ukraine\'s','sp1',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s president called Russian ships carrying weapons','ze1',0.1,(t,l,s)=>{dim(.08);});
B('ships carrying weapons','sp2',0.1,(t,l,s)=>{dim(.08);});
B('legitimate target russia','bk5',0.1,(t,l,s)=>{dim(.08);});
B('Russia has not confirmed those losses.','bp9',0.1,(t,l,s)=>{dim(.08);});
S('Now here\'s why those ship strikes hit Moscow so hard.',[24,55.8,5.8,6.1],(t,l,s)=>{ru(t,s.t0,{fa:.45});nato(t,s.t0+.1,['616','440','428'],.55);liftId('112',t,s.t0+.2,'#ffffff',{h:8,fa:.5});kal(t,s.t0+.3);neon([P9.mos,P9.min,P9.vil,P9.kal],t,s.t0+.8,1.8,'#ffffff',{w:5,dash:[14,10]});neon([P9.ustl,[25,59.6],[21,58.6],[19.6,56.3],P9.balt],t,s.t0+1.4,1.8,'#ff3b2f',{w:6});bars9([['PRE-2022 LAND',92,'#c9d3de'],['2026 SEA',54,'#ff3b2f']],t,s.t0+2.4,W-640,H-190,{bw:200,hmax:300});});
B('nato or belarus according to','bk10',0.1,(t,l,s)=>{dim(.08);});
S('According to Ukrainian state media outlet United24,',[30,50,4,4],(t,l,s)=>stmt('img_ss_isolating',null,null,'','',t,s,C.amber,{src:'United24 Media · Dec 2026'}));
B('about ninety-two percent of its freight came overland.','fr1',0.1,(t,l,s)=>{dim(.08);});
B('freight came overland','ba8',0.1,(t,l,s)=>{dim(.08);});
B('This year, more than half came by sea.','ba7',0.1,(t,l,s)=>{dim(.08);});
B('came by sea','ba2',0.1,(t,l,s)=>{dim(.08);});
B('That means every strike on a Baltic ship','bk12',0.1,(t,l,s)=>{dim(.08);});
B('is a strike on Kaliningrad\'s lifeline.','bk6',0.1,(t,l,s)=>{dim(.08);});
B('lifeline and that','bk9',0.1,(t,l,s)=>{dim(.08);});
B('And that brings us back to Putin\'s call with Trump','bp10',0.1,(t,l,s)=>{dim(.08);});
B('trump on december','ba5',0.1,(t,l,s)=>{dim(.08);});
B('According to Kremlin aide Yuri','is3',0.1,(t,l,s)=>{dim(.08);});
B('Putin warned that if Ukrainian drones','is4',0.1,(t,l,s)=>{dim(.08);});
S('create a real threat to Kaliningrad,',[30,50,4,4],(t,l,s)=>stmt('img_ss_harshest',null,null,'','',t,s,C.amber,{src:'360.ru, citing Yuri Ushakov · 11 Dec 2026'}));
B('A day earlier, Putin had said Russia would respond','bp4',0.1,(t,l,s)=>{dim(.08);});
B('said russia would','bp11',0.1,(t,l,s)=>{dim(.08);});
B('"north, far east and everywhere else."','bs3',0.1,(t,l,s)=>{dim(.08);});
B('and everywhere else','bs5',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the second answer.','sb3',0.1,(t,l,s)=>{dim(.08);});
B('Ukraine\'s war at sea has turned Kaliningrad\'s supply line','sb4',0.1,(t,l,s)=>{dim(.08);chip('SECOND ANSWER',0,330,t,s.t0+0.4,C.amber);});
B('supply line into','sb2',0.1,(t,l,s)=>{dim(.08);});
B('and the Kremlin is now openly linking that threat','sa5',0.1,(t,l,s)=>{dim(.08);});
B('that threat to','sa4',0.1,(t,l,s)=>{dim(.08);});
B('on nato\'s border','sa2',0.1,(t,l,s)=>{dim(.08);});
B('So what exactly is Russia building there?','kt10',0.1,(t,l,s)=>{dim(.08);tag('3 · NATO\'S BALTIC MOVES',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('Ukraine claims it knows.','kr2',0.1,(t,l,s)=>{dim(.08);});
S('On December tenth, President Zelensky said',[30,50,4,4],(t,l,s)=>stmt('img_ss_40000',null,null,'','',t,s,C.cyan,{src:'112.ua · 12 Dec 2026'}));
B('about a new combined-arms army in the Kaliningrad region','km2',0.1,(t,l,s)=>{dim(.08);});
B('army in the','km5',0.1,(t,l,s)=>{dim(.08);});
S('one that could grow from about three thousand personnel',[20.6,54.75,8.4,8.8],(t,l,s)=>{nato(t,s.t0,['616','440'],.5);kal(t,s.t0+.1);[[20.2,54.9],[21.2,54.65],[21.9,54.9],[20.6,54.45]].forEach((p,i)=>icon3('flagw_truck',p,70,t,s.t0+.5+i*.3));const p=prog(t,s.t0+.6,s.t0+3.2);counter(3000+37000*p>=40000?40000:Math.round(3000+37000*eo(p)),W/2,240,t,s.t0,s.t0+.01,{size:110,suf:' TROOPS?',color:'#ffffff'});if(t>s.t0+2.6)tagLbl('UKRAINE\'S CLAIM · RUSSIA HAS NOT COMMENTED',W/2,H-150,YL,A(t,s.t0+2.6,.3));});
B('begun to grow he said','lt1',0.1,(t,l,s)=>{dim(.08);});
B('To be clear: this is Ukraine\'s claim.','kr7',0.1,(t,l,s)=>{dim(.08);});
B('Russia has not commented, and the documents','kt4',0.1,(t,l,s)=>{dim(.08);});
B('documents have not','kt2',0.1,(t,l,s)=>{dim(.08);});
B('But NATO\'s Baltic states are not waiting to find out.','eg2',0.1,(t,l,s)=>{dim(.08);});
B('waiting to find','lt2',0.1,(t,l,s)=>{dim(.08);});
S('In Finland, the army commander showed',[28.5,62.6,5.0,5.3],(t,l,s)=>{liftId('246',t,s.t0,NB,{h:8,fa:.6,lw:3});ru(t,s.t0+.1,{fa:.4});neon([[27.8,70.0],[29.3,69.1],[28.6,68.2],[30.0,67.5],[29.6,66.0],[29.9,64.6],[30.6,63.5],[31.4,62.9],[29.6,61.4],[27.8,60.5]],t,s.t0+.6,2.2,YL,{w:7});icon3('flagw_drone',[30.2,63.6],80,t,s.t0+1.6);if(t>s.t0+2.4)tagLbl('BORDER FORTIFICATIONS · DRONE "KILL ZONE" TRIALS',W/2,H-150,YL,A(t,s.t0+2.4,.3));},{sx:[[0,'whoosh_long',-20]]});
B('including a "kill zone" designed for drones','fo4',0.1,(t,l,s)=>{dim(.08);});
B('drones and unmanned','fo5',0.1,(t,l,s)=>{dim(.08);});
S('In Latvia, the prime minister asked',[25,56.9,6.6,6.9],(t,l,s)=>{liftId('428',t,s.t0,NB,{h:8,fa:.6,lw:3});ru(t,s.t0+.1,{fa:.4});liftId('112',t,s.t0+.2,'#ffffff',{h:8,fa:.4});pin9(P9.rig,'RIGA',t,s.t0+.4,'#ffffff',{dy:-55});if(t>s.t0+1.2)tagLbl('61,000 WARTIME FORCE · UNDERGROUND HQ',W/2,H-150,YL,A(t,s.t0+1.2,.3));});
B('to plan underground headquarters','lz3',0.1,(t,l,s)=>{dim(.08);});
B('and a wartime force of sixty-one thousand.','lz1',0.1,(t,l,s)=>{dim(.08);});
B('sixty one thousand','lz7',0.1,(t,l,s)=>{dim(.08);});
S('And in Estonia, state agencies told residents',[27.6,59.2,8.0,8.4],(t,l,s)=>{liftId('233',t,s.t0,NB,{h:8,fa:.6,lw:3});ru(t,s.t0+.1,{fa:.4});icon3('flagw_border_checkpoint',P9.nar,90,t,s.t0+.5,{lab:'NARVA',col:YL});if(t>s.t0+1.4){const p=pr(P9.nar);xmark(p[0]+60,p[1]-60,A(t,s.t0+1.4,.3),24);}if(t>s.t0+1.8)tagLbl('CROSSING TO RUSSIA CLOSED · 6 MONTHS',W/2,H-150,YL,A(t,s.t0+1.8,.3));});
B('that the crossing into Russia would stay closed','km7',0.1,(t,l,s)=>{dim(.08);});
B('for six months','km8',0.1,(t,l,s)=>{dim(.08);});
B('Normally, a buildup like this would send every Baltic capital','lt5',0.1,(t,l,s)=>{dim(.08);});
B('baltic capital into','lt3',0.1,(t,l,s)=>{dim(.08);});
B('Not this time','km6',0.1,(t,l,s)=>{dim(.08);});
B('not in public','ff3',0.1,(t,l,s)=>{dim(.08);});
S('Lithuania\'s defence minister said',[22.8,55.1,6.6,6.9],(t,l,s)=>{liftId('440',t,s.t0,NB,{h:8,fa:.6,lw:3});kal(t,s.t0+.1);pin9(P9.vil,'VILNIUS',t,s.t0+.4,'#ffffff',{dy:-55});if(t>s.t0+1.2)tagLbl('"THE RISK HAS NOT INCREASED"',W/2,H-150,YL,A(t,s.t0+1.2,.3));});
S('And according to the Baltic Monitor daily digest,',[30,50,4,4],(t,l,s)=>stmt('img_ss_baltic',null,null,'','',t,s,C.amber,{src:'Baltic Monitor · 14 Dec 2026'}));
B('Poland and the Baltic states had gone sixteen days','qe2',0.1,(t,l,s)=>{dim(.08);});
B('sixteen days without','qe3',0.1,(t,l,s)=>{dim(.08);});
B('entering their airspace','ff2',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the third answer.','km10',0.1,(t,l,s)=>{dim(.08);});
B('says russia is','km11',0.1,(t,l,s)=>{dim(.08);});
B('strong army in','km9',0.1,(t,l,s)=>{dim(.08);});
B('and while Lithuania says the risk hasn\'t grown','fo9',0.1,(t,l,s)=>{dim(.08);});
B('hasn\'t grown finland','kt7',0.1,(t,l,s)=>{dim(.08);});
B('Finland, Latvia and Estonia are building, planning and closing borders anyway.','ff5',0.1,(t,l,s)=>{dim(.08);});
B('building planning and','ff1',0.1,(t,l,s)=>{dim(.08);});
B('borders anyway so','ff4',0.1,(t,l,s)=>{dim(.08);});
B('So let\'s close the loops.','kr3',0.1,(t,l,s)=>{dim(.08);tag('4 · WHAT HAPPENS NEXT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('How big is the airlift?',[25,56.8,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.4});nato(t,s.t0+.1,['616','440','428','233','246','752']);kal(t,s.t0+.3);[0,1.0].forEach(d=>mover('flagw_plane',KROUTE,t,s.t0+.5+d,2.8,RUC,{L:70}));if(t>s.t0+1.2)tagLbl('16+ IN 4 DAYS · 2 INTERCEPTED',W/2,H-150,YL,A(t,s.t0+1.2,.3));},{sx:[[0,'whoosh_long',-20]]});
B('big enough that NATO jets intercepted','kr8',0.1,(t,l,s)=>{dim(.08);});
B('of them but','lz6',0.1,(t,l,s)=>{dim(.08);});
B('outside russia can','kr4',0.1,(t,l,s)=>{dim(.08);});
B('Why does Kaliningrad feel threatened?','fb4',0.1,(t,l,s)=>{dim(.08);});
B('Because Ukraine\'s strikes on Baltic shipping','bp12',0.1,(t,l,s)=>{dim(.08);});
B('shipping hit its','bp7',0.1,(t,l,s)=>{dim(.08);});
B('route set off','kt1',0.1,(t,l,s)=>{dim(.08);});
B('and pushed Putin to warn Trump','is1',0.1,(t,l,s)=>{dim(.08);});
B('of the harshest','is6',0.1,(t,l,s)=>{dim(.08);});
B('And what is NATO doing?','fb7',0.1,(t,l,s)=>{dim(.08);});
B('Finland is building a drone kill zone','fo8',0.1,(t,l,s)=>{dim(.08);});
B('latvia is planning','fo2',0.1,(t,l,s)=>{dim(.08);});
B('thousand strong wartime','fo7',0.1,(t,l,s)=>{dim(.08);});
B('and Estonia has shut a key crossing','lz9',0.1,(t,l,s)=>{dim(.08);});
B('while lithuania insists','kt6',0.1,(t,l,s)=>{dim(.08);});
B('risk is unchanged','fb11',0.1,(t,l,s)=>{dim(.08);});
B('So what happens next?','kt8',0.1,(t,l,s)=>{dim(.08);});
B('assessment these are','kr6',0.1,(t,l,s)=>{dim(.08);});
B('not predictions most','fb3',0.1,(t,l,s)=>{dim(.08);});
B('Most likely: the flights continue at a high level','il5',0.1,(t,l,s)=>{dim(.08);});
B('a high level','lz4',0.1,(t,l,s)=>{dim(.08);});
B('new weapons for','kt11',0.1,(t,l,s)=>{dim(.08);});
B('and NATO keeps intercepting and shadowing','kr1',0.1,(t,l,s)=>{dim(.08);});
B('pressure without a','km1',0.1,(t,l,s)=>{dim(.08);});
B('Possible: another Ukrainian strike on a Kaliningrad-bound ship','nd2',0.1,(t,l,s)=>{dim(.08);});
B('on a kaliningrad','nd1',0.1,(t,l,s)=>{dim(.08);});
B('followed by a Russian response aimed at the Baltic states','is11',0.1,(t,l,s)=>{dim(.08);});
B('states which moscow','kt3',0.1,(t,l,s)=>{dim(.08);});
B('of letting ukrainian','fb6',0.1,(t,l,s)=>{dim(.08);});
B('The Baltic states deny that.','fb9',0.1,(t,l,s)=>{dim(.08);});
S('The wildcard: a Russian aircraft or drone enters Polish or Lithuanian airspace',[21.6,54.6,6.8,7.1],(t,l,s)=>{nato(t,s.t0,['616','440'],.6);kal(t,s.t0+.1);ring9(P9.kal,160,t,s.t0+.5,'#ff3b2f',{w:6});mover('flagw_drone',[[21.6,54.9],[22.6,55.2]],t,s.t0+1.0,1.6,RUC,{L:60});mover('flagw_drone',[[21.0,54.45],[21.4,54.0]],t,s.t0+1.4,1.6,RUC,{L:60});if(t>s.t0+2.2)tagLbl('16 DAYS WITHOUT AN INCURSION · AS OF 13 DEC',W/2,H-150,YL,A(t,s.t0+2.2,.3));});
B('and forcing NATO to decide whether to shoot.','kr5',0.1,(t,l,s)=>{dim(.08);});
B('whether to shoot','lb11',0.1,(t,l,s)=>{dim(.08);});
B('Three signals to watch.','fb2',0.1,(t,l,s)=>{dim(.08);});
S('One: the flight trackers.',[27,57.6,4.9,5.2],(t,l,s)=>{ru(t,s.t0,{fa:.45});nato(t,s.t0+.1);kal(t,s.t0+.3);[0,.9,1.8].forEach(d=>mover('flagw_plane',KROUTE,t,s.t0+.4+d,2.6,RUC,{L:70}));if(t>s.t0+1.4)tagLbl('WATCH: 5–6 ARRIVALS A DAY THROUGH CHRISTMAS?',W/2,H-150,YL,A(t,s.t0+1.4,.3));});
B('this is a sustained buildup','ld10',0.1,(t,l,s)=>{dim(.08);});
B('not a one','km3',0.1,(t,l,s)=>{dim(.08);});
B('Two: a named weapon.','kt5',0.1,(t,l,s)=>{dim(.08);chip('SIGNAL 2',0,330,t,s.t0+0.4,C.amber);});
B('watch whether moscow','ld3',0.1,(t,l,s)=>{dim(.08);});
B('new system for','ld2',0.1,(t,l,s)=>{dim(.08);});
B('such as more air defense or missile units.','km12',0.1,(t,l,s)=>{dim(.08);});
B('That would turn Putin\'s words into hardware.','ld8',0.1,(t,l,s)=>{dim(.08);});
B('into hardware three','lz8',0.1,(t,l,s)=>{dim(.08);});
B('Three: the holiday ceasefire.','bs7',0.1,(t,l,s)=>{dim(.08);chip('SIGNAL 3',0,330,t,s.t0+0.4,C.amber);});
B('putin agreed to','bs11',0.1,(t,l,s)=>{dim(.08);});
B('first to january','bs6',0.1,(t,l,s)=>{dim(.08);});
B('from january sixth','bs10',0.1,(t,l,s)=>{dim(.08);});
B('Watch whether strikes on Baltic shipping stop too','fb1',0.1,(t,l,s)=>{dim(.08);});
B('shipping stop too','ld11',0.1,(t,l,s)=>{dim(.08);});
B('or whether Kaliningrad becomes the exception.','kt9',0.1,(t,l,s)=>{dim(.08);});
B('Sixteen Russian transports in four days.','fb10',0.1,(t,l,s)=>{dim(.08);});
B('in four days','il7',0.1,(t,l,s)=>{dim(.08);});
B('Two intercepted by NATO jets.','qn1',0.1,(t,l,s)=>{dim(.08);});
B('A burning cargo ship off Finland.','sf3',0.1,(t,l,s)=>{dim(.08);});
B('And a warning of "the harshest" retaliation over Kaliningrad.','is6',0.1,(t,l,s)=>{dim(.08);});
B('over kaliningrad the','is9',0.1,(t,l,s)=>{dim(.08);});
S('The question now is whether this is a fortress being built',[21,54.8,5.9,6.2],(t,l,s)=>{nato(t,s.t0,['616','440','428','233','276','208','752']);kal(t,s.t0+.4);ring9(P9.kal,140,t,s.t0+1.0,'#ff3b2f',{w:8});bigLbl('KALININGRAD',P9.kal,t,s.t0+1.2,{dy:80,size:50});});
B('This story is moving fast. Subscribe to Northbound','kt6',0.1,(t,l,s)=>{dim(.08);});
B('fast subscribe to','kt2',0.1,(t,l,s)=>{dim(.08);});
B('so you know what changed, and what it means for you.','km6',0.1,(t,l,s)=>{dim(.08);});
B('what it means','km4',0.1,(t,l,s)=>{dim(.08);});
