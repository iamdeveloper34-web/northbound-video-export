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
// ======================= NB26 MAPS — MOSHCHNY / LAVANSAARI =======================
const NB='#3d8bff',RUC='#ff2a1f',YL='#ffd23c',FI_='246',EE_='233',RU_='643',NO_='578';
Object.assign(P9,{msh:[27.85,60.01],gog:[26.98,60.05],tyu:[27.20,59.85],ses:[28.38,60.03],kot:[26.94,60.47],nrv:[28.04,59.46],kro:[29.77,60.00],pri:[28.61,60.36],ustl:[28.40,59.67],spb:[30.31,59.94],hel:[24.94,60.17],tal:[24.75,59.44],kam:[29.20,60.58],ptz:[34.36,61.79],nvi:[34.10,61.86],kor:[30.98,69.40],fiw:[27.85,60.28],eec:[27.85,59.48]});
function ru(t,t0,o={}){liftId(RU_,t,t0,RUC,{h:10,fa:o.fa??.5,lw:3});}
function fi(t,t0,o={}){liftId(FI_,t,t0,NB,{h:8,fa:o.fa??.55,lw:3,flag:o.flag});}
function ee(t,t0,o={}){liftId(EE_,t,t0,NB,{h:8,fa:o.fa??.55,lw:3,flag:o.flag});}
function island(t,t0,o={}){ring9(P9.msh,o.R||26,t,t0,RUC);pin9(P9.msh,o.lab===undefined?'MOSHCHNY':o.lab,t,t0+.2,RUC,{dy:o.dy??-56});}
const SHIPR=[[22.6,59.7],[24.9,59.85],[26.6,59.95],[27.9,59.97],[29.2,60.0],P9.spb];
// ---- HOOK ----
// ---- PART 1 ----
// ---- PART 2 ----
// ---- PART 3 ----
// ---- PART 4 ----

Object.assign(V,{kb1:['foot/nb26/kb1.mp4','Ka-27M helicopter landing, Kaliningrad (archive), 2018 · Russian MoD'],kb4:['foot/nb26/kb4.mp4','Ka-27M helicopter landing, Kaliningrad (archive), 2018 · Russian MoD'],fn5:['foot/nb26/fn5.mp4','Finnish Navy, exercise Freezing Winds, Dec 2025 · Finnish Defence Forces'],wp4:['foot/nb26/wp4.mp4','Russian warships, Gulf of Finland (archive), 2018 · Russian MoD'],wp2:['foot/nb26/wp2.mp4','Russian warships, Gulf of Finland (archive), 2018 · Russian MoD'],fn1:['foot/nb26/fn1.mp4','Finnish Navy, exercise Freezing Winds, Dec 2025 · Finnish Defence Forces'],fn4:['foot/nb26/fn4.mp4','Finnish Navy, exercise Freezing Winds, Dec 2025 · Finnish Defence Forces'],cm6:['foot/nb26/cm6.mp4','Russian military construction (archive), 2020 · Russian MoD'],ga1:['foot/nb26/ga1.mp4','Eastern Gulf of Finland archipelago, Kotka–Hamina (illustrative), 2025 · Visit Kotka-Hamina'],ga6:['foot/nb26/ga6.mp4','Eastern Gulf of Finland archipelago, Kotka–Hamina (illustrative), 2025 · Visit Kotka-Hamina'],sa2:['foot/nb26/sa2.mp4','Copernicus Sentinel-1 satellite (illustrative), 2024 · ESA'],sa5:['foot/nb26/sa5.mp4','Copernicus Sentinel-1 satellite (illustrative), 2024 · ESA'],fw3:['foot/nb26/fw3.mp4','Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces'],fw6:['foot/nb26/fw6.mp4','Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces'],fw1:['foot/nb26/fw1.mp4','Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces'],sb1:['foot/nb26/sb1.mp4','Sentinel-1 radar imaging (illustrative), 2024 · ESA'],kc7:['foot/nb26/kc7.mp4','Ka-29 / Ka-52K deck landings, Northern Fleet (illustrative), 2017 · Russian MoD'],ka5:['foot/nb26/ka5.mp4','Ka-27 helicopter deck landings, Baltic Fleet (archive), 2019 · Russian MoD'],kc9:['foot/nb26/kc9.mp4','Ka-29 / Ka-52K deck landings, Northern Fleet (illustrative), 2017 · Russian MoD'],ga2:['foot/nb26/ga2.mp4','Eastern Gulf of Finland archipelago, Kotka–Hamina (illustrative), 2025 · Visit Kotka-Hamina'],kc6:['foot/nb26/kc6.mp4','Ka-29 / Ka-52K deck landings, Northern Fleet (illustrative), 2017 · Russian MoD'],sb5:['foot/nb26/sb5.mp4','Sentinel-1 radar imaging (illustrative), 2024 · ESA'],hc2:['foot/nb26/hc2.mp4','Helsinki (archive), 2016 · City of Helsinki'],lh2:['foot/nb26/lh2.mp4','Lighthouse island, Finland (illustrative), 2013 · Visit Finland'],lh1:['foot/nb26/lh1.mp4','Lighthouse island, Finland (illustrative), 2013 · Visit Finland'],kb6:['foot/nb26/kb6.mp4','Ka-27M helicopter landing, Kaliningrad (archive), 2018 · Russian MoD'],sb3:['foot/nb26/sb3.mp4','Sentinel-1 radar imaging (illustrative), 2024 · ESA'],en8:['foot/nb26/en8.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],en7:['foot/nb26/en7.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],en9:['foot/nb26/en9.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],en6:['foot/nb26/en6.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],ka1:['foot/nb26/ka1.mp4','Ka-27 helicopter deck landings, Baltic Fleet (archive), 2019 · Russian MoD'],ka4:['foot/nb26/ka4.mp4','Ka-27 helicopter deck landings, Baltic Fleet (archive), 2019 · Russian MoD'],kb2:['foot/nb26/kb2.mp4','Ka-27M helicopter landing, Kaliningrad (archive), 2018 · Russian MoD'],kb5:['foot/nb26/kb5.mp4','Ka-27M helicopter landing, Kaliningrad (archive), 2018 · Russian MoD'],kb3:['foot/nb26/kb3.mp4','Ka-27M helicopter landing, Kaliningrad (archive), 2018 · Russian MoD'],kc1:['foot/nb26/kc1.mp4','Ka-29 / Ka-52K deck landings, Northern Fleet (illustrative), 2017 · Russian MoD'],kc3:['foot/nb26/kc3.mp4','Ka-29 / Ka-52K deck landings, Northern Fleet (illustrative), 2017 · Russian MoD'],kc5:['foot/nb26/kc5.mp4','Ka-29 / Ka-52K deck landings, Northern Fleet (illustrative), 2017 · Russian MoD'],lh6:['foot/nb26/lh6.mp4','Lighthouse island, Finland (illustrative), 2013 · Visit Finland'],ga4:['foot/nb26/ga4.mp4','Eastern Gulf of Finland archipelago, Kotka–Hamina (illustrative), 2025 · Visit Kotka-Hamina'],bg2:['foot/nb26/bg2.mp4','Russian sea border guards, Baltiysk (illustrative), 2019 · Serebryany Osetr'],en3:['foot/nb26/en3.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],kc2:['foot/nb26/kc2.mp4','Ka-29 / Ka-52K deck landings, Northern Fleet (illustrative), 2017 · Russian MoD'],kc8:['foot/nb26/kc8.mp4','Ka-29 / Ka-52K deck landings, Northern Fleet (illustrative), 2017 · Russian MoD'],kc4:['foot/nb26/kc4.mp4','Ka-29 / Ka-52K deck landings, Northern Fleet (illustrative), 2017 · Russian MoD'],bg3:['foot/nb26/bg3.mp4','Russian sea border guards, Baltiysk (illustrative), 2019 · Serebryany Osetr'],bg4:['foot/nb26/bg4.mp4','Russian sea border guards, Baltiysk (illustrative), 2019 · Serebryany Osetr'],ka2:['foot/nb26/ka2.mp4','Ka-27 helicopter deck landings, Baltic Fleet (archive), 2019 · Russian MoD'],ga3:['foot/nb26/ga3.mp4','Eastern Gulf of Finland archipelago, Kotka–Hamina (illustrative), 2025 · Visit Kotka-Hamina'],ap9:['foot/nb26/ap9.mp4','Finnish archipelago (illustrative), 2014 · Visit Finland'],ww1:['foot/nb26/ww1.mp4','Soviet Baltic Fleet, Winter War (archive), 1940 · CSDF'],ww6:['foot/nb26/ww6.mp4','Soviet Baltic Fleet, Winter War (archive), 1940 · CSDF'],ww3:['foot/nb26/ww3.mp4','Soviet Baltic Fleet, Winter War (archive), 1940 · CSDF'],ww5:['foot/nb26/ww5.mp4','Soviet Baltic Fleet, Winter War (archive), 1940 · CSDF'],wl2:['foot/nb26/wl2.mp4','Siege of Leningrad (archive), 1942 · CSDF'],en1:['foot/nb26/en1.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],en2:['foot/nb26/en2.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],en4:['foot/nb26/en4.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],ka3:['foot/nb26/ka3.mp4','Ka-27 helicopter deck landings, Baltic Fleet (archive), 2019 · Russian MoD'],en5:['foot/nb26/en5.mp4','Russian engineering troops, Tyva (illustrative), 2021 · Russian MoD'],ka7:['foot/nb26/ka7.mp4','Ka-27 helicopter deck landings, Baltic Fleet (archive), 2019 · Russian MoD'],ul4:['foot/nb26/ul4.mp4','Ust-Luga port (archive), 2016 · Ust-Luga Company'],ms1:['foot/nb26/ms1.mp4','Baltic Fleet minesweepers, Gulf of Finland (archive), 2021 · Russian MoD'],ul3:['foot/nb26/ul3.mp4','Ust-Luga port (archive), 2016 · Ust-Luga Company'],fw5:['foot/nb26/fw5.mp4','Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces'],kr1:['foot/nb26/kr1.mp4','Kronstadt, Gulf of Finland (archive), 2020 · Russian MoD'],kr4:['foot/nb26/kr4.mp4','Kronstadt, Gulf of Finland (archive), 2020 · Russian MoD'],pm1:['foot/nb26/pm1.mp4','Primorsk oil terminal (archive), 2018 · Transneft TV'],pm3:['foot/nb26/pm3.mp4','Primorsk oil terminal (archive), 2018 · Transneft TV'],pm2:['foot/nb26/pm2.mp4','Primorsk oil terminal (archive), 2018 · Transneft TV'],ul6:['foot/nb26/ul6.mp4','Ust-Luga port (archive), 2016 · Ust-Luga Company'],fw2:['foot/nb26/fw2.mp4','Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces'],fw4:['foot/nb26/fw4.mp4','Finnish Navy, exercise Freezing Winds, Dec 2024 · Finnish Defence Forces'],fb4:['foot/nb26/fb4.mp4','Finnish Border Guard, Gulf of Finland, 2024 · Finnish Border Guard'],nf6:['foot/nb26/nf6.mp4','Finland joins NATO, Brussels, 4 Apr 2023 · NATO'],nm3:['foot/nb26/nm3.mp4','NATO mine-countermeasure group, Baltic (archive), 2020 · NATO MARCOM'],wp1:['foot/nb26/wp1.mp4','Russian warships, Gulf of Finland (archive), 2018 · Russian MoD'],wp3:['foot/nb26/wp3.mp4','Russian warships, Gulf of Finland (archive), 2018 · Russian MoD'],wp6:['foot/nb26/wp6.mp4','Russian warships, Gulf of Finland (archive), 2018 · Russian MoD'],wp5:['foot/nb26/wp5.mp4','Russian warships, Gulf of Finland (archive), 2018 · Russian MoD'],nm1:['foot/nb26/nm1.mp4','NATO mine-countermeasure group, Baltic (archive), 2020 · NATO MARCOM'],fn2:['foot/nb26/fn2.mp4','Finnish Navy, exercise Freezing Winds, Dec 2025 · Finnish Defence Forces'],fb3:['foot/nb26/fb3.mp4','Finnish Border Guard, Gulf of Finland, 2024 · Finnish Border Guard'],fb1:['foot/nb26/fb1.mp4','Finnish Border Guard, Gulf of Finland, 2024 · Finnish Border Guard'],fb2:['foot/nb26/fb2.mp4','Finnish Border Guard, Gulf of Finland, 2024 · Finnish Border Guard'],fb5:['foot/nb26/fb5.mp4','Finnish Border Guard, Gulf of Finland, 2024 · Finnish Border Guard'],kr2:['foot/nb26/kr2.mp4','Kronstadt, Gulf of Finland (archive), 2020 · Russian MoD'],pm5:['foot/nb26/pm5.mp4','Primorsk oil terminal (archive), 2018 · Transneft TV'],fn3:['foot/nb26/fn3.mp4','Finnish Navy, exercise Freezing Winds, Dec 2025 · Finnish Defence Forces'],kr5:['foot/nb26/kr5.mp4','Kronstadt, Gulf of Finland (archive), 2020 · Russian MoD'],ms2:['foot/nb26/ms2.mp4','Baltic Fleet minesweepers, Gulf of Finland (archive), 2021 · Russian MoD'],nm6:['foot/nb26/nm6.mp4','NATO mine-countermeasure group, Baltic (archive), 2020 · NATO MARCOM'],nm5:['foot/nb26/nm5.mp4','NATO mine-countermeasure group, Baltic (archive), 2020 · NATO MARCOM'],rl3:['foot/nb26/rl3.mp4','Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD'],lf4:['foot/nb26/lf4.mp4','Live-fire, Ladoga range, Karelia (archive), 2021 · Russian MoD'],ni4:['foot/nb26/ni4.mp4','Naval infantry artillery, Murmansk region (archive), 2022 · Russian MoD'],sb4:['foot/nb26/sb4.mp4','Sentinel-1 radar imaging (illustrative), 2024 · ESA'],sb2:['foot/nb26/sb2.mp4','Sentinel-1 radar imaging (illustrative), 2024 · ESA'],tk1:['foot/nb26/tk1.mp4','Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD'],tk5:['foot/nb26/tk5.mp4','Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD'],tk6:['foot/nb26/tk6.mp4','Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD'],an4:['foot/nb26/an4.mp4','Arctic motor rifles, Northern Fleet (archive), 2022 · Russian MoD'],tc2:['foot/nb26/tc2.mp4','Russian tank crews, Leningrad region (archive), 2021 · Russian MoD'],an1:['foot/nb26/an1.mp4','Arctic motor rifles, Northern Fleet (archive), 2022 · Russian MoD'],ni1:['foot/nb26/ni1.mp4','Naval infantry artillery, Murmansk region (archive), 2022 · Russian MoD'],lf1:['foot/nb26/lf1.mp4','Live-fire, Ladoga range, Karelia (archive), 2021 · Russian MoD'],ak2:['foot/nb26/ak2.mp4','Arctic motor rifles, Kola Peninsula (archive), 2021 · Russian MoD'],rl1:['foot/nb26/rl1.mp4','Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD'],rl2:['foot/nb26/rl2.mp4','Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD'],tc1:['foot/nb26/tc1.mp4','Russian tank crews, Leningrad region (archive), 2021 · Russian MoD'],rl6:['foot/nb26/rl6.mp4','Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD'],rl5:['foot/nb26/rl5.mp4','Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD'],sz1:['foot/nb26/sz1.mp4','Russian special forces, Leningrad region (archive), 2021 · Russian MoD'],sz4:['foot/nb26/sz4.mp4','Russian special forces, Leningrad region (archive), 2021 · Russian MoD'],ak6:['foot/nb26/ak6.mp4','Arctic motor rifles, Kola Peninsula (archive), 2021 · Russian MoD'],sz2:['foot/nb26/sz2.mp4','Russian special forces, Leningrad region (archive), 2021 · Russian MoD'],sz6:['foot/nb26/sz6.mp4','Russian special forces, Leningrad region (archive), 2021 · Russian MoD'],ak1:['foot/nb26/ak1.mp4','Arctic motor rifles, Kola Peninsula (archive), 2021 · Russian MoD'],ak4:['foot/nb26/ak4.mp4','Arctic motor rifles, Kola Peninsula (archive), 2021 · Russian MoD'],ak3:['foot/nb26/ak3.mp4','Arctic motor rifles, Kola Peninsula (archive), 2021 · Russian MoD'],ak5:['foot/nb26/ak5.mp4','Arctic motor rifles, Kola Peninsula (archive), 2021 · Russian MoD'],lf3:['foot/nb26/lf3.mp4','Live-fire, Ladoga range, Karelia (archive), 2021 · Russian MoD'],kh6:['foot/nb26/kh6.mp4','Finnish reservists, exercise KEHÄ 22 (archive), 2022 · Finnish Defence Forces'],kh5:['foot/nb26/kh5.mp4','Finnish reservists, exercise KEHÄ 22 (archive), 2022 · Finnish Defence Forces'],lf2:['foot/nb26/lf2.mp4','Live-fire, Ladoga range, Karelia (archive), 2021 · Russian MoD'],lf5:['foot/nb26/lf5.mp4','Live-fire, Ladoga range, Karelia (archive), 2021 · Russian MoD'],ld4:['foot/nb26/ld4.mp4','Finnish local defence exercise, Mar 2026 · Finnish Defence Forces'],rl4:['foot/nb26/rl4.mp4','Tanks loaded onto rail, Western Military District (archive), 2022 · Russian MoD'],vb5:['foot/nb26/vb5.mp4','Vaalimaa border crossing, Finland, 2024 · Finnish Border Guard'],ld6:['foot/nb26/ld6.mp4','Finnish local defence exercise, Mar 2026 · Finnish Defence Forces'],tp2:['foot/nb26/tp2.mp4','Toompea, Tallinn (archive), 2015 · Riigikogu'],rs4:['foot/nb26/rs4.mp4','Finnish reservists, local defence, Sep 2026 · Finnish Defence Forces'],vb3:['foot/nb26/vb3.mp4','Vaalimaa border crossing, Finland, 2024 · Finnish Border Guard'],rs5:['foot/nb26/rs5.mp4','Finnish reservists, local defence, Sep 2026 · Finnish Defence Forces'],vb6:['foot/nb26/vb6.mp4','Vaalimaa border crossing, Finland, 2024 · Finnish Border Guard'],rs1:['foot/nb26/rs1.mp4','Finnish reservists, local defence, Sep 2026 · Finnish Defence Forces'],rs6:['foot/nb26/rs6.mp4','Finnish reservists, local defence, Sep 2026 · Finnish Defence Forces'],kh3:['foot/nb26/kh3.mp4','Finnish reservists, exercise KEHÄ 22 (archive), 2022 · Finnish Defence Forces'],kh4:['foot/nb26/kh4.mp4','Finnish reservists, exercise KEHÄ 22 (archive), 2022 · Finnish Defence Forces'],ld3:['foot/nb26/ld3.mp4','Finnish local defence exercise, Mar 2026 · Finnish Defence Forces'],vb1:['foot/nb26/vb1.mp4','Vaalimaa border crossing, Finland, 2024 · Finnish Border Guard'],ld2:['foot/nb26/ld2.mp4','Finnish local defence exercise, Mar 2026 · Finnish Defence Forces'],am1:['foot/nb26/am1.mp4','Arctic motor-rifle exercise, Murmansk region (archive), 2020 · Russian MoD'],am3:['foot/nb26/am3.mp4','Arctic motor-rifle exercise, Murmansk region (archive), 2020 · Russian MoD'],am4:['foot/nb26/am4.mp4','Arctic motor-rifle exercise, Murmansk region (archive), 2020 · Russian MoD'],am2:['foot/nb26/am2.mp4','Arctic motor-rifle exercise, Murmansk region (archive), 2020 · Russian MoD'],am6:['foot/nb26/am6.mp4','Arctic motor-rifle exercise, Murmansk region (archive), 2020 · Russian MoD'],sb6:['foot/nb26/sb6.mp4','Sentinel-1 radar imaging (illustrative), 2024 · ESA'],tk2:['foot/nb26/tk2.mp4','Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD'],tk3:['foot/nb26/tk3.mp4','Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD'],tk4:['foot/nb26/tk4.mp4','Russian T-72B3 tanks, Leningrad region (archive), 2022 · Russian MoD']});
S('Russia is rebuilding a World War Two naval base between Finland and Estonia.',[26.5,60.0,5.6,7.0],(t,l,s)=>{fi(t,s.t0+.2,{flag:'flag_fi'});ee(t,s.t0+.4,{flag:'flag_ee'});ru(t,s.t0+.6,{fa:.4});bigLbl('FINLAND',[25.6,61.2],t,s.t0+.9,{size:46});bigLbl('ESTONIA',[25.6,58.75],t,s.t0+1.1,{size:46});island(t,s.t0+1.6);},{sx:[[0,'whoosh_long',-20]]});
B('And now, the helipads are ready.','kb1',0.1,(t,l,s)=>{dim(.08);});
B('the helipads are ready.','kb4',0.1,(t,l,s)=>{dim(.08);});
S('Satellites caught it.',[27.6,60.1,8.2,8.9],(t,l,s)=>{fi(t,s.t0,{fa:.4});ee(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.35});island(t,s.t0+.3,{dy:60});ruler(P9.msh,P9.fiw,'30 KM',t,s.t0+1.4,YL);if(t>s.t0+2.4)tagLbl('≈30 KM FROM FINLAND\'S WATERS',W/2,H-150,YL,A(t,s.t0+2.4,.3));});
S('By November: new military buildings',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_bld',t,s,'Moshchny island, June vs late 2026 · satellite image via Postimees / The Baltic Sentinel');});
S('and two brand-new helicopter pads.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_hel',t,s,'Two new helipads, Moshchny, Nov 2026 · satellite image via Postimees / The Baltic Sentinel');});
S('Thirty kilometres from Finland\'s waters.',[30,50,4,4],(t,l,s)=>stmt('img_ss_kyivpost',null,null,'','',t,s,C.amber,{src:'Kyiv Post · 14 Dec 2026'}));
S('And this island has a past.',[27.2,60.3,7.2,7.8],(t,l,s)=>{fi(t,s.t0,{flag:'flag_fi',fa:.6});ru(t,s.t0+.2,{fa:.35});ring9(P9.msh,26,t,s.t0+.4,NB);pin9(P9.msh,'LAVANSAARI',t,s.t0+.5,NB,{dy:-56});if(t>s.t0+1.6)tagLbl('FINNISH UNTIL THE WINTER WAR · 1939',W/2,H-150,YL,A(t,s.t0+1.6,.3));if(t>s.t0+3.4)neon([P9.msh,P9.spb],t,s.t0+3.4,1.2,RUC,{w:5,dash:[14,10]});});
B('finland lost it to moscow','fn5',0.1,(t,l,s)=>{dim(.08);});
B('Now Moscow is turning it back into a military post','wp4',0.1,(t,l,s)=>{dim(.08);});
B('into a military','wp2',0.1,(t,l,s)=>{dim(.08);});
B('right in the middle of NATO\'s newest sea border.','fn1',0.1,(t,l,s)=>{dim(.08);});
B('sea border moscow','fn4',0.1,(t,l,s)=>{dim(.08);});
B('Moscow has not said what it is building.','cm6',0.1,(t,l,s)=>{dim(.08);});
B('But the island\'s location tells its own story.','ga1',0.1,(t,l,s)=>{dim(.08);});
B('its own story','ga6',0.1,(t,l,s)=>{dim(.08);});
B('In the next few minutes','sa2',0.1,(t,l,s)=>{dim(.08);});
B('what the satellites','sa5',0.1,(t,l,s)=>{dim(.08);});
B('this one rock','fw3',0.1,(t,l,s)=>{dim(.08);});
B('to russia and','fw6',0.1,(t,l,s)=>{dim(.08);});
B('finland it belongs','fw1',0.1,(t,l,s)=>{dim(.08);});
B('Let\'s start with the pictures.','sb1',0.1,(t,l,s)=>{dim(.08);tag('1 · THE ISLAND',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
S('The island is called Moshchny.',[29.0,60.0,7.6,8.2],(t,l,s)=>{ru(t,s.t0,{fa:.35});island(t,s.t0+.3,{lab:'MOSHCHNY · LAVANSAARI'});pin9(P9.spb,'ST PETERSBURG',t,s.t0+1.2,'#ffffff',{dy:-50});ruler(P9.msh,P9.spb,'120 KM',t,s.t0+1.8,YL);if(t>s.t0+2.6)tagLbl('≈14 KM² · FOREST AND ROCK',W/2,H-150,YL,A(t,s.t0+2.6,.3));});
B('rock a hundred and twenty','kc7',0.1,(t,l,s)=>{dim(.08);});
B('west of saint','ka5',0.1,(t,l,s)=>{dim(.08);});
B('On December eleventh, the Estonian newspaper Postimees','kc9',0.1,(t,l,s)=>{dim(.08);});
B('newspaper postimees and','ga2',0.1,(t,l,s)=>{dim(.08);});
B('english site the','kc6',0.1,(t,l,s)=>{dim(.08);});
B('published satellite images of the island.','sb5',0.1,(t,l,s)=>{dim(.08);});
B('Two days later, Finland\'s biggest newspaper','hc2',0.1,(t,l,s)=>{dim(.08);});
B('newspaper helsingin sanomat','lh2',0.1,(t,l,s)=>{dim(.08);});
B('checked the same','lh1',0.1,(t,l,s)=>{dim(.08);});
B('most of what','kb6',0.1,(t,l,s)=>{dim(.08);});
B('Here is the timeline.','sb3',0.1,(t,l,s)=>{dim(.08);});
S('June 2026: an empty field.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_bld',t,s,'Moshchny island, June vs late 2026 · satellite image via Postimees / The Baltic Sentinel');});
B('Summer: the forest is cleared along an inland road.','en8',0.1,(t,l,s)=>{dim(.08);});
B('an inland road','en7',0.1,(t,l,s)=>{dim(.08);});
S('Crews start rebuilding the old piers in Okolnaya Bay.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_pier',t,s,'Okolnaya Bay piers, 2025 vs 2026 · satellite image via Postimees / The Baltic Sentinel');});
B('A visitor reports stones being pulled','en9',0.1,(t,l,s)=>{dim(.08);});
B('an old staircase','en6',0.1,(t,l,s)=>{dim(.08);});
S('By November: at least two long, red-roofed buildings.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_hs',t,s,'New structures, pier and old airfield on Lavansaari / Moshchny, Dec 2026 · Helsingin Sanomat graphic (Copernicus data)');});
S('And two new helipads.',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_hel',t,s,'Two new helipads, Moshchny, Nov 2026 · satellite image via Postimees / The Baltic Sentinel');});
B('Now, a helipad sounds small.','ka1',0.1,(t,l,s)=>{dim(.08);chip('HELIPAD = FAST REINFORCEMENT',0,330,t,s.t0+0.4,C.amber);});
B('it is not','ka4',0.1,(t,l,s)=>{dim(.08);});
B('A helipad means troops, equipment and supplies can arrive in minutes','kb2',0.1,(t,l,s)=>{dim(.08);});
B('and supplies can','kb5',0.1,(t,l,s)=>{dim(.08);});
B('without waiting for','kb3',0.1,(t,l,s)=>{dim(.08);});
B('On a remote island, that is the difference','kc1',0.1,(t,l,s)=>{dim(.08);});
B('between a lookout','kc3',0.1,(t,l,s)=>{dim(.08);});
B('you can reinforce','kc5',0.1,(t,l,s)=>{dim(.08);});
B('And that is exactly what one Estonian expert pointed out.','lh6',0.1,(t,l,s)=>{dim(.08);});
B('expert pointed out','ga4',0.1,(t,l,s)=>{dim(.08);});
B('oidsalu is a','bg2',0.1,(t,l,s)=>{dim(.08);});
B('estonia\'s ministry of','en3',0.1,(t,l,s)=>{dim(.08);});
B('He says the new buildings could let Russia move people','kc2',0.1,(t,l,s)=>{dim(.08);});
B('move people and','kc8',0.1,(t,l,s)=>{dim(.08);});
B('island much faster','kc4',0.1,(t,l,s)=>{dim(.08);});
B('Until this summer, the island held almost nothing','bg3',0.1,(t,l,s)=>{dim(.08);});
B('nothing a border','bg4',0.1,(t,l,s)=>{dim(.08);});
B('radar one old','ka2',0.1,(t,l,s)=>{dim(.08);});
B('pier and an','ga3',0.1,(t,l,s)=>{dim(.08);});
B('So why spend money on it now?','ap9',0.1,(t,l,s)=>{dim(.08);});
B('To answer that, you have to know what this island used to be.','ww1',0.1,(t,l,s)=>{dim(.08);});
B('this island used','ww6',0.1,(t,l,s)=>{dim(.08);});
S('In World War Two, it was a fully working Soviet naval base',[27.8,60.0,8.0,8.6],(t,l,s)=>{ru(t,s.t0,{fa:.35});fi(t,s.t0,{fa:.35});ee(t,s.t0,{fa:.35});island(t,s.t0+.2,{lab:'SOVIET NAVAL BASE · 1941–45'});icon3('flagw_warship',[28.3,59.93],70,t,s.t0+.8);icon3('flagw_warship',[27.5,59.95],60,t,s.t0+1.1);if(t>s.t0+1.8)tagLbl('BALTIC FLEET BASE · WWII',W/2,H-150,YL,A(t,s.t0+1.8,.3));});
S('In November 1942, Finnish torpedo boats raided the harbour',[30,50,4,4],(t,l,s)=>{bg(1);still('img_st_mtb',t,s,'Finnish torpedo boat, 30 Nov 1942 (archive, location unstated) · SA-kuva');});
B('and sank a Soviet gunboat','ww3',0.1,(t,l,s)=>{dim(.08);});
B('right at its','ww5',0.1,(t,l,s)=>{dim(.08);});
B('After the war, the navy left.','wl2',0.1,(t,l,s)=>{dim(.08);});
B('For almost eighty years, the island was little more than a lighthouse','en1',0.1,(t,l,s)=>{dim(.08);});
B('more than a','en2',0.1,(t,l,s)=>{dim(.08);});
S('Then, in November 2024, Russia quietly closed the outer islands',[27.7,60.0,8.2,8.7],(t,l,s)=>{ru(t,s.t0,{fa:.35});fi(t,s.t0,{fa:.35});ee(t,s.t0,{fa:.35});[['msh','MOSHCHNY',-50],['gog','GOGLAND',-50],['tyu','B. TYUTERS',54],['ses','SESKAR',54]].forEach(([k,n,dy],i)=>{pin9(P9[k],n,t,s.t0+.3+i*.35,RUC,{dy});});if(t>s.t0+2)tagLbl('CLOSED TO CIVILIANS · NOV 2024',W/2,H-150,YL,A(t,s.t0+2,.3));});
B('visitors the official reason drone','en4',0.1,(t,l,s)=>{dim(.08);});
B('reason drone threats','ka3',0.1,(t,l,s)=>{dim(.08);});
B('About a year and a half later, the bulldozers arrived.','en5',0.1,(t,l,s)=>{dim(.08);});
B('the bulldozers arrived','ka7',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the first answer.','en5',0.1,(t,l,s)=>{dim(.08);chip('ANSWER 1',0,330,t,s.t0+0.4,C.amber);});
B('russia turning an','en7',0.1,(t,l,s)=>{dim(.08);});
B('into a military','en6',0.1,(t,l,s)=>{dim(.08);});
B('buildings rebuilt piers','en3',0.1,(t,l,s)=>{dim(.08);});
B('kilometres from finnish','en1',0.1,(t,l,s)=>{dim(.08);});
B('But the real question is: why this island?','kb1',1.1,(t,l,s)=>{dim(.08);tag('2 · WHY HERE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('why this island','ga6',0.1,(t,l,s)=>{dim(.08);});
S('Look at the map.',[26.8,60.0,6.4,6.9],(t,l,s)=>{fi(t,s.t0,{flag:'flag_fi'});ee(t,s.t0+.3,{flag:'flag_ee'});ru(t,s.t0+.6,{fa:.45});pin9(P9.hel,'HELSINKI',t,s.t0+1.4,'#ffffff');pin9(P9.tal,'TALLINN',t,s.t0+1.6,'#ffffff',{dy:52});ruler(P9.hel,P9.tal,'≈80 KM',t,s.t0+2.2,YL);if(t>s.t0+3)tagLbl('THE GULF OF FINLAND',W/2,H-150,YL,A(t,s.t0+3,.3));});
B('estonia on the south russia','ul4',0.1,(t,l,s)=>{dim(.08);});
B('the far eastern','ms1',0.1,(t,l,s)=>{dim(.08);});
B('helsinki and tallinn','ul3',0.1,(t,l,s)=>{dim(.08);});
B('about eighty kilometres','fw5',0.1,(t,l,s)=>{dim(.08);});
S('And for Russia, this corridor is a lifeline.',[28.6,60.0,7.4,7.9],(t,l,s)=>{ru(t,s.t0,{fa:.45});fi(t,s.t0,{fa:.35});ee(t,s.t0,{fa:.35});[['spb','ST PETERSBURG',-50],['kro','KRONSTADT',52],['pri','PRIMORSK',-50],['ustl','UST-LUGA',52]].forEach(([k,n,dy],i)=>pin9(P9[k],n,t,s.t0+.5+i*.4,'#ffffff',{dy}));[0,1.3,2.6].forEach(d=>mover('flagw_tanker',SHIPR,t,s.t0+1+d,5,YL,{L:70}));if(t>s.t0+2.6)tagLbl('RUSSIA\'S ONLY SEA ROAD TO ST PETERSBURG',W/2,H-150,YL,A(t,s.t0+2.6,.3));});
B('So does every ship to Kronstadt','kr1',0.1,(t,l,s)=>{dim(.08);});
B('naval base guarding','kr4',0.1,(t,l,s)=>{dim(.08);});
B('And so does every tanker loading at Ust-Luga and Primorsk','pm1',0.1,(t,l,s)=>{dim(.08);});
B('and primorsk two','pm3',0.1,(t,l,s)=>{dim(.08);});
B('russia\'s biggest oil','pm2',0.1,(t,l,s)=>{dim(.08);});
S('Moshchny sits right on those routes.',[27.6,59.95,7.9,8.4],(t,l,s)=>{ru(t,s.t0,{fa:.35});fi(t,s.t0,{fa:.35});ee(t,s.t0,{fa:.35});neon(SHIPR.slice(1),t,s.t0,1.4,YL,{w:4,dash:[12,9]});island(t,s.t0+.3);pin9(P9.kot,'KOTKA',t,s.t0+.9,'#ffffff');ruler(P9.msh,P9.kot,'70 KM',t,s.t0+1.3,C.cyan);ruler(P9.msh,P9.eec,'60 KM',t,s.t0+2.2,C.cyan);if(t>s.t0+3)tagLbl('A WATCHTOWER ON THE SHIPPING LANE',W/2,H-150,YL,A(t,s.t0+3,.3));});
B('From there, Russia can watch every ship','ul6',0.1,(t,l,s)=>{dim(.08);});
B('comes and goes','fw2',0.1,(t,l,s)=>{dim(.08);});
B('Now pause and think about what changed.','fw4',0.1,(t,l,s)=>{dim(.08);});
B('changed before 2023','fb4',0.1,(t,l,s)=>{dim(.08);});
S('Before 2023, only one side of this gulf was NATO: Estonia.',[26.6,60.0,5.6,6.0],(t,l,s)=>{ee(t,s.t0+.2,{flag:'flag_ee',fa:.7});ru(t,s.t0,{fa:.4});liftId(FI_,t,s.t0,'#9aa4b2',{h:4,fa:.25,lw:2});if(t>s.t0+1.2)tagLbl('NATO SHORE: ESTONIA ONLY',W/2,H-150,YL,A(t,s.t0+1.2,.3));});
S('Then Finland joined.',[26.6,60.0,6.0,6.3],(t,l,s)=>{ee(t,s.t0,{flag:'flag_ee',fa:.6});fi(t,s.t0+.2,{flag:'flag_fi',fa:.7});ru(t,s.t0,{fa:.4});island(t,s.t0+1.2,{lab:''});if(t>s.t0+.8)tagLbl('FINLAND JOINS NATO · 4 APR 2023',W/2,H-150,YL,A(t,s.t0+.8,.3));});
B('Overnight, both shores of Russia\'s sea gate','nf6',0.1,(t,l,s)=>{dim(.08);});
B('to saint petersburg','nm3',0.1,(t,l,s)=>{dim(.08);});
B('Meelis Oidsalu says that is the point.','wp1',0.1,(t,l,s)=>{dim(.08);});
B('that is the','wp3',0.1,(t,l,s)=>{dim(.08);});
B('In his view, Moscow wants to make sure its warships','wp6',0.1,(t,l,s)=>{dim(.08);});
B('sure its warships','wp5',0.1,(t,l,s)=>{dim(.08);});
B('between saint petersburg','nm1',0.1,(t,l,s)=>{dim(.08);});
B('sea in a','fn2',0.1,(t,l,s)=>{dim(.08);});
S('And the gulf is no longer quiet.',[28.2,59.95,7.4,7.9],(t,l,s)=>{ru(t,s.t0,{fa:.4});fi(t,s.t0,{fa:.3});ee(t,s.t0,{fa:.3});icon3('flagw_cargo_ship',[27.6,59.85],70,t,s.t0+.2);icon3('flagw_warship',[28.9,60.05],70,t,s.t0+.4);if(t>s.t0+1){const [x,y]=pr([27.6,59.85]);boom(x,y,t,s.t0+1.2);}if(t>s.t0+1.5){const [x,y]=pr([28.9,60.05]);boom(x,y,t,s.t0+1.7);}if(t>s.t0+2.2)tagLbl('DRONE STRIKES ON RUSSIAN SHIPS · NOV 2026',W/2,H-150,YL,A(t,s.t0+2.2,.3));});
B('we covered those strikes here','fb3',0.1,(t,l,s)=>{dim(.08);});
B('But here is the detail that matters.','fb1',0.1,(t,l,s)=>{dim(.08);});
B('oidsalu says the','fb2',0.1,(t,l,s)=>{dim(.08);});
B('cannot explain this','fb5',0.1,(t,l,s)=>{dim(.08);});
B('The construction started in the summer, months before.','kr2',0.1,(t,l,s)=>{dim(.08);});
B('summer months before','pm5',0.1,(t,l,s)=>{dim(.08);});
B('Which means this was planned.','fn3',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the second answer.','kr5',0.1,(t,l,s)=>{dim(.08);chip('ANSWER 2',0,330,t,s.t0+0.4,C.amber);});
B('sits on the','ms2',0.1,(t,l,s)=>{dim(.08);});
B('petersburg and with','nm6',0.1,(t,l,s)=>{dim(.08);});
B('in nato russia','nm5',0.1,(t,l,s)=>{dim(.08);});
B('sure it can','fw3',0.1,(t,l,s)=>{dim(.08);});
B('And if you think this is just one island','rl3',0.1,(t,l,s)=>{dim(.08);tag('3 · THE BIGGER BUILD-UP',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('island look at','lf4',0.1,(t,l,s)=>{dim(.08);});
B('ten days earlier','ni4',0.1,(t,l,s)=>{dim(.08);});
S('On December fourth, Reuters published satellite images',[30,50,4,4],(t,l,s)=>stmt('img_ss_reuters',null,null,'','',t,s,C.amber,{src:'Reuters via The Straits Times · 4 Dec 2026'}));
B('near Finland and Norway, compared year on year.','sb4',0.1,(t,l,s)=>{dim(.08);});
B('compared year on','sb2',0.1,(t,l,s)=>{dim(.08);});
S('In Kamenka, on the Karelian Isthmus',[29.0,60.75,7.8,8.3],(t,l,s)=>{fi(t,s.t0,{flag:'flag_fi',fa:.5});ru(t,s.t0,{fa:.4});pin9(P9.kam,'KAMENKA · 69TH DIVISION',t,s.t0+.4,RUC,{dy:56});ruler(P9.kam,[28.62,61.05],'≈60 KM',t,s.t0+1.2,YL);if(t>s.t0+2)tagLbl('NEW FIRING RANGES + STORAGE',W/2,H-150,YL,A(t,s.t0+2,.3));});
B('That base is home to the 69th Motor Rifle Division','tk1',0.1,(t,l,s)=>{dim(.08);});
B('motor rifle division','tk5',0.1,(t,l,s)=>{dim(.08);});
B('until 2024 near','tk6',0.1,(t,l,s)=>{dim(.08);});
S('Near Petrozavodsk, already Russia\'s biggest equipment store near Finland',[31.8,61.5,6.3,6.8],(t,l,s)=>{fi(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.4});pin9(P9.kam,'KAMENKA',t,s.t0+.2,RUC,{dy:52});pin9(P9.ptz,'PETROZAVODSK',t,s.t0+.6,RUC,{dy:52});pin9(P9.nvi,'NOVAYA VILGA',t,s.t0+1.4,RUC,{dy:-50});if(t>s.t0+2)tagLbl('3 NEW BUILDINGS · POSSIBLE BUNKERS',W/2,H-150,YL,A(t,s.t0+2,.3));});
B('bunkers at novaya vilga a','an4',0.1,(t,l,s)=>{dim(.08);});
B('At Novaya Vilga, a forest the size','tc2',0.1,(t,l,s)=>{dim(.08);});
B('a hundred and','an1',0.1,(t,l,s)=>{dim(.08);});
B('been cleared for','ni1',0.1,(t,l,s)=>{dim(.08);});
S('And at Korzunovo, about sixteen kilometres from Norway',[30.6,69.35,8.0,8.5],(t,l,s)=>{liftId(NO_,t,s.t0,NB,{h:8,fa:.55,lw:3,flag:'flag_no'});fi(t,s.t0,{fa:.4});ru(t,s.t0,{fa:.4});pin9(P9.kor,'KORZUNOVO',t,s.t0+.4,RUC,{dy:56});ruler(P9.kor,[30.62,69.42],'16 KM',t,s.t0+1.2,YL);if(t>s.t0+2)tagLbl('2 NEW TRAINING AREAS',W/2,H-150,YL,A(t,s.t0+2,.3));});
S('The pattern is simple.',[30.5,64,4.8,5.1],(t,l,s)=>{fi(t,s.t0,{flag:'flag_fi',fa:.55});liftId(NO_,t,s.t0,NB,{h:6,fa:.45,lw:2});ee(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.4});[['msh',''],['kam',''],['ptz',''],['nvi',''],['kor','']].forEach(([k],i)=>{ring9(P9[k],22,t,s.t0+.3+i*.25,RUC);pin9(P9[k],null,t,s.t0+.3+i*.25,RUC);});if(t>s.t0+1.8)tagLbl('BRIGADES → DIVISIONS · TENS OF THOUSANDS OF TROOPS',W/2,H-150,YL,A(t,s.t0+1.8,.3));});
B('that could eventually bring tens','lf1',0.1,(t,l,s)=>{dim(.08);});
B('troops to nato\'s','ak2',0.1,(t,l,s)=>{dim(.08);});
B('There is one catch.','rl1',0.1,(t,l,s)=>{dim(.08);});
B('those troops are','rl2',0.1,(t,l,s)=>{dim(.08);});
B('They are fighting in Ukraine.','tc1',0.1,(t,l,s)=>{dim(.08);});
B('Today, these are empty barracks waiting for an army.','rl6',0.1,(t,l,s)=>{dim(.08);});
B('waiting for an','rl5',0.1,(t,l,s)=>{dim(.08);});
B('And this is not the first time Moscow has practiced on these islands.','sz1',0.1,(t,l,s)=>{dim(.08);});
B('has practiced on','sz4',0.1,(t,l,s)=>{dim(.08);});
S('In 2018, Russian special forces parachuted onto Gogland',[27.0,60.25,8.2,8.6],(t,l,s)=>{fi(t,s.t0,{fa:.45});ee(t,s.t0,{fa:.35});ru(t,s.t0,{fa:.35});pin9(P9.gog,'GOGLAND · JUL 2018',t,s.t0+.3,RUC,{dy:56});pin9(P9.kot,'KOTKA',t,s.t0+.6,'#ffffff');ruler(P9.gog,P9.kot,'≈40 KM',t,s.t0+1.1,YL);mover('flagw_plane',[[29.5,60.0],[28.2,60.03],P9.gog],t,s.t0+.8,2.2,RUC,{L:60});});
B('about forty kilometres from kotka','ak6',0.1,(t,l,s)=>{dim(.08);});
B('They rehearsed destroying radars','sz2',0.1,(t,l,s)=>{dim(.08);});
B('anti ship missile','sz6',0.1,(t,l,s)=>{dim(.08);});
B('So that\'s the third answer.','ak1',0.1,(t,l,s)=>{dim(.08);chip('ANSWER 3',0,330,t,s.t0+0.4,C.amber);});
B('is one piece','ak4',0.1,(t,l,s)=>{dim(.08);});
B('from the gulf','ak3',0.1,(t,l,s)=>{dim(.08);});
B('designed for an','ak5',0.1,(t,l,s)=>{dim(.08);});
B('home after ukraine','lf3',0.1,(t,l,s)=>{dim(.08);});
B('Now, to be fair, not everyone is alarmed.','kh6',0.1,(t,l,s)=>{dim(.08);tag('4 · THE OTHER SIDE',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('is alarmed finnish','kh5',0.1,(t,l,s)=>{dim(.08);});
B('Finnish analyst Emil Kastehelmi','lf2',0.1,(t,l,s)=>{dim(.08);});
B('the black bird','lf5',0.1,(t,l,s)=>{dim(.08);});
B('he was not','ld4',0.1,(t,l,s)=>{dim(.08);});
B('He sees the construction as part of Russia\'s known reorganisation','rl4',0.1,(t,l,s)=>{dim(.08);});
B('known reorganisation and','vb5',0.1,(t,l,s)=>{dim(.08);});
B('he expects more','ld6',0.1,(t,l,s)=>{dim(.08);});
B('No Finnish or Estonian official has commented','tp2',0.1,(t,l,s)=>{dim(.08);});
B('on the island','rs4',0.1,(t,l,s)=>{dim(.08);});
B('ministry did not','vb3',0.1,(t,l,s)=>{dim(.08);});
B('And nobody outside Moscow knows yet','rs5',0.1,(t,l,s)=>{dim(.08);});
B('will live in','vb6',0.1,(t,l,s)=>{dim(.08);});
S('Finland is not waiting to find out.',[29,63.5,5.3,5.6],(t,l,s)=>{fi(t,s.t0,{flag:'flag_fi',fa:.65});ru(t,s.t0,{fa:.4});neon([[27.8,60.55],[29.0,61.2],[30.3,62.3],[31.4,62.9],[30.0,64.0],[29.6,65.2],[30.0,66.7],[29.1,68.0]],t,s.t0+.5,2.4,YL,{w:6});if(t>s.t0+1.4)tagLbl('BORDER CLOSED · 200 KM FENCE',W/2,H-150,YL,A(t,s.t0+1.4,.3));});
B('has left the treaty banning anti-personnel landmines','rs1',0.1,(t,l,s)=>{dim(.08);});
B('personnel landmines and','rs6',0.1,(t,l,s)=>{dim(.08);});
B('and plans to grow its wartime reserve','kh3',0.1,(t,l,s)=>{dim(.08);});
B('to about one','kh4',0.1,(t,l,s)=>{dim(.08);});
B('by 2031 so','ld3',0.1,(t,l,s)=>{dim(.08);});
S('So let\'s close the loops.',[27.6,60.05,7.6,8.0],(t,l,s)=>{fi(t,s.t0,{fa:.45});ee(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.4});island(t,s.t0+.3);neon(SHIPR.slice(1),t,s.t0+.6,1.6,YL,{w:4,dash:[12,9]});});
B('has new military buildings a','vb1',0.1,(t,l,s)=>{dim(.08);});
B('pier and two','ld2',0.1,(t,l,s)=>{dim(.08);});
B('kilometres from finland\'s','fw4',0.1,(t,l,s)=>{dim(.08);});
B('Why this island?','pm2',0.1,(t,l,s)=>{dim(.08);});
B('only sea road','pm3',0.1,(t,l,s)=>{dim(.08);});
B('kronstadt and russia\'s','pm5',0.1,(t,l,s)=>{dim(.08);});
B('ports a road','pm1',0.1,(t,l,s)=>{dim(.08);});
B('between two nato','ga1',0.1,(t,l,s)=>{dim(.08);});
B('And is it part of something bigger?','am1',0.1,(t,l,s)=>{dim(.08);});
B('yes reuters found','am3',0.1,(t,l,s)=>{dim(.08);});
B('sites expanding near','am4',0.1,(t,l,s)=>{dim(.08);});
B('norway built for','am2',0.1,(t,l,s)=>{dim(.08);});
B('troops who are','am6',0.1,(t,l,s)=>{dim(.08);});
B('So what happens next?','rs6',0.1,(t,l,s)=>{dim(.08);tag('5 · WHAT NEXT',t,s.t0,C.amber);},{sx:[[0,'whoosh_long',-20]]});
B('our assessment these','sa5',0.1,(t,l,s)=>{dim(.08);});
B('possibilities not predictions','sa2',0.1,(t,l,s)=>{dim(.08);});
B('Most likely: the building continues quietly.','rs1',0.1,(t,l,s)=>{dim(.08);});
B('quietly more satellite','en2',0.1,(t,l,s)=>{dim(.08);});
B('images more barracks','en4',0.1,(t,l,s)=>{dim(.08);});
B('official word from','en8',0.1,(t,l,s)=>{dim(.08);});
B('Possible: Finland and Estonia respond with more patrols','fn2',0.1,(t,l,s)=>{dim(.08);});
B('patrols more surveillance','fn5',0.1,(t,l,s)=>{dim(.08);});
B('checks on russian','fn4',0.1,(t,l,s)=>{dim(.08);});
B('The wildcard: if the war in Ukraine ends','rl3',0.1,(t,l,s)=>{dim(.08);});
B('ends those empty','rl2',0.1,(t,l,s)=>{dim(.08);});
B('to fill and','rl5',0.1,(t,l,s)=>{dim(.08);});
B('stops being a','rl6',0.1,(t,l,s)=>{dim(.08);});
B('becomes a front','rl1',0.1,(t,l,s)=>{dim(.08);});
B('Three signals to watch.','sb6',0.1,(t,l,s)=>{dim(.08);});
B('One: helicopters.','kb3',0.1,(t,l,s)=>{dim(.08);});
B('satellite images show','kb4',0.1,(t,l,s)=>{dim(.08);});
B('actually using those','kb6',0.1,(t,l,s)=>{dim(.08);});
S('Two: Helsinki and Tallinn.',[24.9,59.8,7.6,8.0],(t,l,s)=>{fi(t,s.t0,{flag:'flag_fi',fa:.55});ee(t,s.t0,{flag:'flag_ee',fa:.55});pin9(P9.hel,'HELSINKI',t,s.t0+.3,'#ffffff');pin9(P9.tal,'TALLINN',t,s.t0+.5,'#ffffff',{dy:52});});
B('Three: Ukraine.','tk2',0.1,(t,l,s)=>{dim(.08);});
B('any ceasefire talks','tk3',0.1,(t,l,s)=>{dim(.08);});
B('day russia\'s units','tk4',0.1,(t,l,s)=>{dim(.08);});
B('these new bases','tk5',0.1,(t,l,s)=>{dim(.08);});
B('An empty field in June.','ga3',0.1,(t,l,s)=>{dim(.08);});
B('Two helipads in November.','ka2',0.1,(t,l,s)=>{dim(.08);});
B('A Finnish island turned Russian outpost.','lh6',0.1,(t,l,s)=>{dim(.08);});
B('outpost and five','lh2',0.1,(t,l,s)=>{dim(.08);});
B('And five more sites growing along NATO\'s newest border.','vb1',0.1,(t,l,s)=>{dim(.08);});
B('nato\'s newest border','vb5',0.1,(t,l,s)=>{dim(.08);});
B('The question is not whether Russia is building.','ka7',0.1,(t,l,s)=>{dim(.08);});
B('building it is','ka5',0.1,(t,l,s)=>{dim(.08);});
B('that island a','ka4',0.1,(t,l,s)=>{dim(.08);});
B('This story is moving fast.','fn3',0.1,(t,l,s)=>{dim(.08);});
B('subscribe to northbound','fn1',0.1,(t,l,s)=>{dim(.08);});
B('and what it','kh6',0.1,(t,l,s)=>{dim(.08);});
