// ===== Northbound ep02: Russian missiles in Poland, Putin revenge, Riyadh/Iran =====
// Shots are anchored to script phrases; anch.py resolves them to times (estimated now, ASR later).
const FPS=30,Tq=x=>Math.round(x*FPS)/FPS,END=window.ANCH.END;
window.SKIP=[];
const SH=[];
function at(a){if(typeof a==='number')return a;const p=Array.isArray(a)?a[0]:a,d=Array.isArray(a)?a[1]:0;const v=window.ANCH.A[p];if(v===undefined){console.warn('ANCHOR?',p);return 0;}return Math.max(0,v+d-.12);}
function S(a,cam,f,o={}){SH.push({t0:Tq(at(a)),a,cam,f,kind:'map',...o});}
function B(a,k,ss,g,o={}){const v=V[k]||[k,o.cap||''];SH.push({t0:Tq(at(a)),a,kind:'clip',file:v[0],ss,cap:o.cap||v[1],g,...o});}
const F4='foot/v4/',F5='foot/v5/',F8='foot/v8/',FX='foot/v10/',FY='foot/v11/',FA='foot/v12/',FB='foot/v13/',FC='foot/v14/',FD='foot/v15/';
const V={
 f16:[FA+'d969005.mp4','Portuguese Air Force F-16s, NATO Baltic Air Policing, Estonia (illustrative) · DVIDS (public domain)'],
 f35a:[FA+'d832903.mp4','U.S. F-35s at Ämari Air Base, Estonia (illustrative) · U.S. Air Force (public domain)'],
 f15a:[FA+'d829482.mp4','F-15E alert launch practice, Ämari Air Base, Estonia (illustrative) · U.S. Air Force (public domain)'],
 f15s:[FA+'d830066.mp4','F-15E jets in Estonia (illustrative) · U.S. Air Force (public domain)'],
 fpv:[FA+'d994908.mp4','FPV drone training, 2026 (illustrative) · U.S. Army (public domain)'],
 owa:[F5+'d1010459.mp4','One-way attack drone training, 2026 (illustrative) · U.S. Army (public domain)'],
 fire:[FA+'d480385.mp4','Fuel-fire training (illustrative) · U.S. military (public domain)'],
 form:[FA+'d968328.mp4','U.S. and NATO ships in formation (illustrative) · U.S. Navy (public domain)'],
 absalon:[FA+'d1009605.mp4','Danish frigate HDMS Absalon departs Gdynia for BALTOPS 2026 (illustrative) · DVIDS (public domain)'],
 cuas:[F5+'d1021130.mp4','Counter-drone training, 173rd Airborne, Germany, 2026 (illustrative) · U.S. Army (public domain)'],
 rus:[F8+'d733911.mp4','Russian Navy warship at sea (illustrative) · U.S. Navy (public domain)'],
 balt:[FY+'d1009696.mp4','BALTOPS 26 ships sail in formation, Baltic Sea · U.S. Navy (public domain)'],
 nato:[FY+'d1012722.mp4','NATO allies train to secure the Baltic Sea, 2026 · DVIDS (public domain)'],
 vls:[FY+'d1008000.mp4','U.S. destroyer vertical launch (illustrative) · U.S. Navy (public domain)'],
 bulk:[FY+'d1001027.mp4','USS Bulkeley fires missiles, 2026 (illustrative) · U.S. Navy (public domain)'],
 sm2:[FY+'d1006805.mp4','USS Lassen SM-2 launch, 2026 (illustrative) · U.S. Navy (public domain)'],
 tomk:[FY+'d997750.mp4','USS Frank E. Petersen Jr. fires Tomahawks, 2026 (illustrative) · U.S. Navy (public domain)'],
 sky:[FY+'d996146.mp4','Drone in flight, training (illustrative) · U.S. Army (public domain)'],
 mine:[FY+'d1015811.mp4','Training mine, RIMPAC 2026 (illustrative) · U.S. Navy (public domain)'],
 brad:[FY+'d993637.mp4','U.S. Bradleys in Poland, 2026 · U.S. Army (public domain)'],
 b2:[FX+'d1001585.mp4','B-2 Spirit, 2026 (illustrative) · U.S. Air Force (public domain)'],
 b2b:[FX+'d1016149.mp4','B-2 Spirit stealth bomber (illustrative) · U.S. Air Force (public domain)'],
 f35:[FX+'d1018495.mp4','F-35 fighters, 2026 (illustrative) · U.S. Air Force (public domain)'],
 pat:[FX+'d975010.mp4','Patriot air-defense launch (illustrative) · U.S. Army (public domain)'],
 cvn:[F5+'d1020096.mp4','Flight operations aboard USS George Washington, 2026 · U.S. Navy (public domain)'],
 tank:[F4+'d1006057.mp4','Oil tanker at sea, 2026 (illustrative) · U.S. Central Command (public domain)'],
 cst:[FD+'d999267.mp4','D.C. National Guard Civil Support Team, hazmat training (illustrative) · DVIDS (public domain)'],
 cbrf:[FD+'d995821.mp4','Defense CBRN Response Force training (illustrative) · DVIDS (public domain)'],
 gas:[FD+'d1011479.mp4','CBRN defense training, Fort Leonard Wood (illustrative) · U.S. Marine Corps (public domain)'],
 jf15:[FD+'d663735.mp4','Japan Air Self-Defense Force F-15s take off (illustrative) · DVIDS (public domain)'],
 jsdf:[FD+'d1001048.mp4','Fighter operations with the JASDF, 2026 (illustrative) · U.S. Air Force (public domain)'],
 tr71:[FC+'d1016637.mp4','USS Theodore Roosevelt (CVN 71) flight deck, RIMPAC 2026 · U.S. Navy (public domain)'],
 trrail:[FC+'d1016638.mp4','USS Theodore Roosevelt sailors man the rails, RIMPAC 2026 · U.S. Navy (public domain)'],
 ncr:[FC+'d963455.mp4','National Capital Region air defense, U.S. Coast Guard (illustrative) · DVIDS (public domain)'],
 cud:[FC+'d975237.mp4','Counter-drone team engages aerial target (illustrative) · DVIDS (public domain)'],
 cud2:[FC+'d968221.mp4','Aerial target engagement simulation (illustrative) · DVIDS (public domain)'],
 bah:[FY+'d993913.mp4','Counter-drone systems at NSA Bahrain, 2026 (illustrative) · U.S. Navy (public domain)'],
 nsab:[FY+'d994098.mp4','Naval Support Activity Bahrain, 2026 · U.S. Navy (public domain)'],
 tgt:[FB+'d1006413.mp4','Target drone launch, air-defense exercise (illustrative) · U.S. Army (public domain)'],
 mq9:[FB+'d1008268.mp4','MQ-9 Reaper takes off (illustrative) · U.S. Air Force (public domain)'],
 mq9n:[FB+'d973192.mp4','MQ-9 Reaper, night operations (illustrative) · U.S. Air Force (public domain)'],
 fuel:[FB+'d1010742.mp4','Army refueling operation (illustrative) · U.S. Army (public domain)'],
 avg:[FB+'d1018446.mp4','Avenger air-defense system (illustrative) · DVIDS (public domain)'],
 slink:[FB+'d964384.mp4','Airmen set up a Starlink terminal (illustrative) · U.S. Air National Guard (public domain)'],
 stout:[FB+'d986889.mp4','Sgt Stout air-defense live fire, Germany (illustrative) · U.S. Army (public domain)'],
 pink:[FY+'d999860.mp4','USS Pinckney fires missiles, 2026 (illustrative) · U.S. Navy (public domain)'],
 ghwb:[F5+'d1007393.mp4','Flight operations aboard USS George H.W. Bush, 2026 · U.S. Navy (public domain)'],
 night:[F5+'d1012164.mp4','Night flight operations aboard USS George H.W. Bush, 2026 · U.S. Navy (public domain)'],
 strk:[F4+'d1021498.mp4','CENTCOM strikes on IRGC targets in Iran, earlier in 2026 (illustrative) · U.S. Central Command (public domain)'],
 spru:[F4+'d997963.mp4','USS Spruance fires Tomahawk land-attack missiles (illustrative) · U.S. Navy (public domain)'],
 dis:[F4+'d1029004.mp4','U.S. forces disable a vessel violating the blockade, 2026 · U.S. Central Command (public domain)'],
 seadr:[F4+'d1014441.mp4','U.S. sea drones strike an IRGC facility, earlier in 2026 (illustrative) · U.S. Central Command (public domain)'],
 blk:[F4+'d1006671.mp4','U.S. blockade against Iran, 2026 · U.S. Central Command (public domain)'],
 thermal:[F4+'d1006186.mp4','U.S. forces disable vessels violating the blockade, 2026 (illustrative) · U.S. Central Command (public domain)'],
 gun:[F4+'d1003285.mp4','USS Pinckney helicopter crew, blockade operations, 2026 (illustrative) · U.S. Navy (public domain)'],
 bino:[F4+'d1009085.mp4','USS Rafael Peralta watch, blockade operations, 2026 (illustrative) · U.S. Navy (public domain)'],
 tankh:[F4+'d1007639.mp4','Tanker seen from a U.S. Marine helicopter, 2026 (illustrative) · U.S. Marine Corps (public domain)'],
 f16d:[FY+'d865353.mp4','F-16 desert takeoff (illustrative) · U.S. Air Force (public domain)'],
 ops:[FY+'d1010380.mp4','Military operations center (illustrative) · DVIDS (public domain)'],
 cic:[F5+'d1016142.mp4','Combat information center screens (illustrative) · U.S. Navy (public domain)'],
 p8:[F8+'d1014374.mp4','Military aircraft on the ramp (illustrative — not the An-12) · U.S. Navy (public domain)'],
 wing:[F8+'d754021.mp4','Military aircraft in flight (illustrative) · U.S. Navy (public domain)'],
 merch:[F4+'d1003055.mp4','Merchant vessel at sea, 2026 (illustrative) · U.S. Central Command (public domain)'],
};
const PL={qeshm:[55.92,26.80],bandar:[56.27,27.18],isa:[50.59,25.92],manama:[50.58,26.22],kuwait:[47.98,29.37],salem:[47.52,29.35],khasab:[56.25,26.18],taragas:[56.27,26.30],kirkuk:[44.39,35.47],ceyhan:[35.82,36.88],yagunovo:[86.0,55.33],novosib:[82.92,55.03],kansk:[95.7,56.2],meade:[-76.77,39.11],manila:[120.98,14.6],pyong:[125.75,39.03],doha:[51.53,25.29],muscat:[58.4,23.59],wh:[-77.0365,38.8977],capitol:[-77.009,38.8899],pentagon:[-77.056,38.871],dc:[-77.03,38.90],tehran:[51.39,35.69],iranc:[53.5,32.5],hormuz:[56.45,26.5],
 bridge:[36.52,45.30],kerch:[36.47,45.36],crimea:[34.2,45.2],sevas:[33.52,44.6],moscow:[37.62,55.75],kyiv:[30.52,50.45],kyivN:[30.50,50.49],kyivS:[30.59,50.405],cherkasy:[32.06,49.44],
 okino:[130.11,34.24],yonaguni:[123.0,24.47],taiwan:[121.0,23.7],taitung:[121.14,22.75],shenzhen:[114.06,22.54],tokyo:[139.69,35.68],fukuoka:[130.4,33.59],beijing:[116.4,39.9],ua_n:[33.2,51.2],melitopol:[35.37,46.84],mariupol:[37.55,47.1],rostov:[39.72,47.23]};
const REF=[[49.95,53.1,'NOVOKUIBYSHEVSK'],[39.74,54.63,'RYAZAN'],[38.84,44.9,'AFIPSKY'],[46.03,51.53,'SARATOV'],[39.87,57.63,'YAROSLAVL'],[73.37,54.99,'OMSK'],[44.2,56.15,'NIZHNY NOVGOROD'],[55.97,54.74,'UFA'],[32.02,59.45,'KIRISHI']];
const LANE1=[[57.4,25.85],[56.8,26.32],[56.48,26.55],[56.05,26.56],[55.55,26.33]],LANE2=[[55.5,26.42],[56.0,26.64],[56.5,26.66],[56.9,26.42],[57.5,25.95]];
const ROUTE=[[33.2,51.2],[35.5,52.6],[37.0,54.6],[37.62,55.75]];const RB=[[33.0,47.0],[34.6,46.0],[36.52,45.30]];const LC=[[39.72,47.23],[37.55,47.1],[35.37,46.84],[34.5,45.9],[34.1,45.0]];
const RV=[[36.5,49.6],[39.5,49.2],[42.3,48.8],[44.47,48.50]];
window.AEC=PL.wh;window.LENS=[];
// ---------- overlay helpers (ep7 kit) ----------
function tag(str,t,t0,col=C.amber,o={}){head(str,t,t0,{x:o.x??96,y:o.y??140,size:o.size||50,col,sub:o.sub,ssize:24});}
function mm(ll,z,label,t,t0,col=C.cyan){const a=A(t,t0+.15,.3);if(a<=0)return;lens(W-250,H-260,150,ll,z,a,t,t0+.15,col,label);}
function bx(x,y,w,h,t,t0,lab,col=C.cyan,o={}){const a=A(t,t0,.2);if(a<=0)return;const p=eob(A(t,t0,.45));const dx=Math.sin(t*1.3)*4,dy=Math.cos(t*1.1)*3;x+=dx;y+=dy;
  const cx=x+w/2,cy=y+h/2,ww=w*(1.35-.35*p),hh=h*(1.35-.35*p),L=Math.min(ww,hh)*.22;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=4;ctx.shadowColor=col;ctx.shadowBlur=14;
  [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([sx,sy])=>{const X=cx+sx*ww/2,Y=cy+sy*hh/2;ctx.beginPath();ctx.moveTo(X-sx*L,Y);ctx.lineTo(X,Y);ctx.lineTo(X,Y-sy*L);ctx.stroke();});
  ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(cx-12,cy);ctx.lineTo(cx+12,cy);ctx.moveTo(cx,cy-12);ctx.lineTo(cx,cy+12);ctx.stroke();ctx.restore();
  if(lab){const lx=o.lx??(cx+ww/2+70),ly=o.ly??(cy-hh/2-40);const q=A(t,t0+.35,.3);ctx.save();ctx.globalAlpha=q;ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(cx+(lx>cx?ww/2:-ww/2),cy-hh/2);ctx.lineTo(lx,ly);ctx.lineTo(lx+(lx>cx?40:-40),ly);ctx.stroke();ctx.restore();
    pill(lab,lx+(lx>cx?40:-40)+(lx>cx?1:-1)*(lab.length*13+40),ly,q,col,30);}}
function hudB(t){ctx.save();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2;const m=40,L=46;[[m,m,1,1],[W-m,m,-1,1],[W-m,H-m,-1,-1],[m,H-m,1,-1]].forEach(([x,y,sx,sy])=>{ctx.beginPath();ctx.moveTo(x,y+sy*L);ctx.lineTo(x,y);ctx.lineTo(x+sx*L,y);ctx.stroke();});
  ctx.fillStyle=Math.floor(t*2)%2?'rgba(255,60,50,.95)':'rgba(255,60,50,.35)';ctx.beginPath();ctx.arc(W-150,72,7,0,7);ctx.fill();ctx.restore();txt('LIVE FEED',W-136,80,{size:18,font:'Inter',weight:800,ls:3,color:'#e8edf5'});}
function cap(s,t){txt(s,60,H-38,{size:17,font:'Inter',weight:600,color:'rgba(235,240,248,.82)',ls:1});}
function bigq(lines,t,t0,o={}){ctx.save();const g=ctx.createLinearGradient(0,H*.45,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.72)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();big(lines,t,t0,{y:o.y??H-230,ls:3});}
function dkill(x,y,t,t0,tk,an=0){const p=prog(t,t0,tk);if(t<tk){drone(x-260*(1-p)*Math.cos(an),y-160*(1-p),an,1.3,A(t,t0,.2));}else{burst(x,y,t,tk,110,1.4);xmark(x,y,A(t,tk+.15,.15)*(1-A(t,tk+1.2,.4)),26);}}
function icon(kind,x,y,sc,a,col=C.amber){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(sc,sc);ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=6;ctx.shadowColor=col;ctx.shadowBlur=16;ctx.lineJoin='round';
  if(kind==='factory'){ctx.beginPath();ctx.moveTo(-50,40);ctx.lineTo(-50,-5);ctx.lineTo(-20,10);ctx.lineTo(-20,-5);ctx.lineTo(10,10);ctx.lineTo(10,-40);ctx.lineTo(30,-40);ctx.lineTo(30,10);ctx.lineTo(50,10);ctx.lineTo(50,40);ctx.closePath();ctx.stroke();}
  else if(kind==='radar'){ctx.beginPath();ctx.ellipse(0,-6,40,22,-.5,0,Math.PI);ctx.stroke();ctx.beginPath();ctx.moveTo(0,10);ctx.lineTo(0,46);ctx.moveTo(-24,46);ctx.lineTo(24,46);ctx.stroke();ctx.beginPath();ctx.moveTo(4,-14);ctx.lineTo(26,-40);ctx.stroke();}
  else if(kind==='mine'){ctx.beginPath();ctx.arc(0,0,28,0,7);ctx.fill();for(let k=0;k<8;k++){const a2=k*Math.PI/4;ctx.beginPath();ctx.moveTo(Math.cos(a2)*28,Math.sin(a2)*28);ctx.lineTo(Math.cos(a2)*44,Math.sin(a2)*44);ctx.stroke();}}
  else if(kind==='doc'){ctx.strokeRect(-34,-46,68,92);for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(-22,-26+k*18);ctx.lineTo(22,-26+k*18);ctx.stroke();}}
  else if(kind==='atom'){for(let k=0;k<3;k++){ctx.save();ctx.rotate(k*Math.PI/3);ctx.beginPath();ctx.ellipse(0,0,52,18,0,0,7);ctx.stroke();ctx.restore();}ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.fill();}
  else if(kind==='tankf'){ctx.beginPath();ctx.ellipse(0,-30,46,12,0,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(-46,-30);ctx.lineTo(-46,34);ctx.ellipse(0,34,46,12,0,Math.PI,0,true);ctx.lineTo(46,-30);ctx.stroke();}
  else if(kind==='clock'){ctx.beginPath();ctx.arc(0,0,46,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-30);ctx.moveTo(0,0);ctx.lineTo(22,8);ctx.stroke();}
  else if(kind==='train'){rr0(-50,-34,100,60,10);ctx.stroke();ctx.fillRect(-36,-22,30,20);ctx.fillRect(6,-22,30,20);for(const x of[-28,28]){ctx.beginPath();ctx.arc(x,36,9,0,7);ctx.stroke();}}
  else if(kind==='cross'){ctx.fillRect(-14,-46,28,92);ctx.fillRect(-46,-14,92,28);}
  else if(kind==='money'){ctx.beginPath();ctx.arc(0,0,46,0,7);ctx.stroke();ctx.font='700 60px Oswald';ctx.textAlign='center';ctx.fillText('$',0,22);}
  else if(kind==='eye'){ctx.beginPath();ctx.moveTo(-56,0);ctx.quadraticCurveTo(0,-46,56,0);ctx.quadraticCurveTo(0,46,-56,0);ctx.stroke();ctx.beginPath();ctx.arc(0,0,16,0,7);ctx.fill();}
  ctx.restore();}
function chip(s,x,y,t,t0,col=C.red,ok=false){const a=A(t,t0,.2);if(a<=0)return;const p=eob(A(t,t0,.4));const S2=(ok?'✓  ':'✕  ')+s;ctx.save();ctx.font='700 38px Oswald';ctx.letterSpacing='0px';const tw=ctx.measureText(S2).width;ctx.restore();const bw=Math.min(W-160,Math.max(600,tw+110));ctx.save();ctx.translate(x,y);ctx.scale(p,p);card(-bw/2,-50,bw,100,a,col);ctx.restore();txt(S2,x+6,y+14,{size:38,align:'center',a,color:col});}
function num(n,t,t0){txt(String(n),150,260,{size:180,color:C.amber,a:A(t,t0)});}
function clockT(s,x,y,t,t0,col=C.white){const a=A(t,t0,.25);if(a<=0)return;ctx.save();ctx.globalAlpha=a*.85;ctx.fillStyle='rgba(6,10,18,.78)';rr0(x-170,y-70,340,110,14);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();ctx.restore();txt(s,x,y+12,{size:76,align:'center',a,color:col,ls:4});}
// distance ruler between two lon/lat points
function ruler(a,b,lab,t,t0,col=C.cyan){const p=eo(A(t,t0,.8));if(p<=0)return;const [x1,y1]=pr(a),[x2,y2]=pr(b);const x=x1+(x2-x1)*p,y=y1+(y2-y1)*p;ctx.save();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.shadowColor=col;ctx.shadowBlur=12;ctx.setLineDash([14,9]);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x,y);ctx.stroke();ctx.setLineDash([]);
  const an=Math.atan2(y2-y1,x2-x1)+Math.PI/2;[[x1,y1],[x,y]].forEach(([u,v])=>{ctx.beginPath();ctx.moveTo(u+Math.cos(an)*14,v+Math.sin(an)*14);ctx.lineTo(u-Math.cos(an)*14,v-Math.sin(an)*14);ctx.stroke();});ctx.restore();
  if(p>.9)pill(lab,(x1+x2)/2+Math.cos(an)*70,(y1+y2)/2+Math.sin(an)*70,A(t,t0+.7,.25),col,34);}
// swarm of drones travelling along a lon/lat route
function swarm(route,t,t0,t1,n=7,sc=1.1,col){const p=prog(t,t0,t1);const pts=route.map(pr);let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d;}
  const posAt=u=>{let d=u*L;for(let i=0;i<seg.length;i++){if(d<=seg[i]){const q=d/seg[i];return [pts[i][0]+(pts[i+1][0]-pts[i][0])*q,pts[i][1]+(pts[i+1][1]-pts[i][1])*q,Math.atan2(pts[i+1][1]-pts[i][1],pts[i+1][0]-pts[i][0])];}d-=seg[i];}const k=pts.length-1;return [pts[k][0],pts[k][1],0];};
  for(let i=0;i<n;i++){const u=cl(p-i*.025);const [x,y,an]=posAt(u);const ox=(rnd(i)-.5)*60,oy=(rnd(i+9)-.5)*60;drone(x+ox,y+oy,an,sc,A(t,t0,.3));}}
// side-profile Buyan-M style corvette (generic, illustrative)
function shipSide(cx,cy,L,a,o={},t=0){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(cx,cy);const s=L/100;ctx.scale(s,s);ctx.lineJoin='round';
  ctx.shadowColor='rgba(70,210,255,.6)';ctx.shadowBlur=18;ctx.fillStyle='#1b2433';ctx.strokeStyle='#7fd8ff';ctx.lineWidth=.5;
  ctx.beginPath();ctx.moveTo(-50,0);ctx.lineTo(50,-2);ctx.lineTo(44,8);ctx.lineTo(-47,8);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-30,0);ctx.lineTo(-28,-7);ctx.lineTo(-6,-7);ctx.lineTo(-4,-12);ctx.lineTo(10,-12);ctx.lineTo(14,-1.5);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(2,-12);ctx.lineTo(3,-24);ctx.lineTo(5,-24);ctx.lineTo(6,-12);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(0,-20);ctx.lineTo(8,-20);ctx.stroke();
  ctx.fillRect(31,-5,5,3);ctx.beginPath();ctx.moveTo(35,-4);ctx.lineTo(43,-6);ctx.lineWidth=1.2;ctx.stroke();ctx.lineWidth=.5;
  ctx.fillRect(-26,-10,3,3);ctx.beginPath();ctx.moveTo(-24.5,-10);ctx.lineTo(-24.5,-13);ctx.stroke();
  ctx.shadowBlur=0;for(let i=0;i<4;i++){ctx.fillStyle=o.hl==='vls'?(Math.floor(t*4+i)%2?'#ffb12b':'#ff4a36'):'#2a3446';ctx.fillRect(-17+i*2.6,-5,2.2,4.5);ctx.strokeRect(-17+i*2.6,-5,2.2,4.5);}
  ctx.restore();
  const hl=(px,py,lab,col,dx,dy)=>{const x=cx+px*s,y=cy+py*s;ring2(x,y,28,t,o.t0||0,col,a);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x,y-28);ctx.lineTo(x+dx*.6,y+dy);ctx.lineTo(x+dx,y+dy);ctx.stroke();ctx.restore();pill(lab,x+dx+(dx>0?1:-1)*(lab.length*12+40),y+dy,a,col,30);};
  if(o.hl==='gun')hl(36,-4,'100 MM GUN',C.amber,160,-140);
  if(o.hl==='ciws')hl(-24.5,-11,'RAPID-FIRE CANNON',C.amber,-160,-140);
  if(o.hl==='vls')hl(-12,-3,'8-CELL VERTICAL LAUNCHER',C.red,-60,-190);
  if(o.len){const y=cy+14*s;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=C.cyan;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx-50*s,y);ctx.lineTo(cx+50*s,y);ctx.moveTo(cx-50*s,y-12);ctx.lineTo(cx-50*s,y+12);ctx.moveTo(cx+50*s,y-12);ctx.lineTo(cx+50*s,y+12);ctx.stroke();ctx.restore();txt('≈ 74 M',cx,y+60,{size:48,align:'center',a,color:C.cyan});}
  txt('Illustrative graphic',W-60,H-44,{size:16,font:'Inter',weight:600,align:'right',color:'#9aa4b6',a});}
function shipAt(ll,t,a=1,sc=1.5,ang=-.15){const [x,y]=pr(ll);warship(x,y,ang,sc,a);}
function hitShip(ll,t,t0,n=4,sc=1.5){const [x,y]=pr(ll);for(let i=0;i<n;i++){const tk=t0+.8+i*.35;const sx=x-420+i*40,sy=y-260-i*30;if(t<tk){const p=prog(t,t0+i*.1,tk);drone(sx+(x-sx)*p,sy+(y-sy)*p,Math.atan2(y-sy,x-sx),sc,A(t,t0+i*.1,.2));}else burst(x+(i-1.5)*14,y+(i%2)*10,t,tk,90,1.4);}if(t>t0+.8)smoke(x,y,t,t0+1,1);}// ======================= SHOT LIST (Northbound ep01) =======================
function bio(x,y,r,a,t,col=C.red){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.rotate(Math.sin(t*.8)*.08);ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=22;ctx.lineWidth=r*.14;for(let k=0;k<3;k++){const an=k*2.094-Math.PI/2;ctx.beginPath();ctx.arc(Math.cos(an)*r*.42,Math.sin(an)*r*.42,r*.5,0,7);ctx.stroke();}ctx.beginPath();ctx.arc(0,0,r*.2,0,7);ctx.stroke();ctx.beginPath();ctx.arc(0,0,r*.95,0,7);ctx.globalAlpha=a*.5;ctx.stroke();ctx.restore();}
Object.assign(V,{wh_arrive:['foot/nb/trump_arrive.mp4','Trump arrives in Shenzhen, Nov 2026 · The White House (public domain)'],pu_sco:['foot/nb/putin_arrive.mp4','Putin at the 2018 SCO summit, Qingdao (archive, not Shenzhen) · Kremlin.ru (CC BY 4.0)'],sco_hall:['foot/nb/summit_table.mp4','2018 SCO summit, Qingdao (archive, illustrative) · Kremlin.ru (CC BY 4.0)'],tr_gag:['foot/nb/trump_speak.mp4','Trump speaks to reporters at the White House, Oct 6, 2026 (archive) · The White House (public domain)'],kerch:['foot/nb/kerch.mp4','Strike on the Crimean (Kerch) Bridge, Nov 2026 · SBU, Security Service of Ukraine (official release)'],zel_add:['foot/nb/zel.mp4','Zelenskyy video address (archive) · Office of the President of Ukraine (CC BY 4.0)']});
// person node: owner-supplied photo if present (assets/ph_*.jpg), otherwise flag + silhouette
const PHC={ph_tusk:'Tusk: Wikimedia Commons',ph_rutte:'Rutte: Wikimedia Commons',ph_orpo:'Orpo: Wikimedia Commons',ph_jones:'Jones: Wikimedia Commons',ph_trump:'Trump: The White House (public domain)',ph_xi:'Xi: Wikimedia Commons (CC BY 4.0)',ph_putin:'Putin: Kremlin.ru (CC BY 4.0)',ph_zel:'Zelenskyy: President.gov.ua (CC BY 4.0)',ph_merz:'Merz: Sandro Halank, Wikimedia Commons (CC BY-SA 4.0)',ph_wang:'Wang Yi: Wikimedia Commons (public domain)',ph_schumer:'Schumer: U.S. Senate (public domain)',ph_peskov:'Peskov: Kremlin.ru (CC BY 4.0)',ph_sybiha:'Sybiha: Wikimedia Commons (CC BY 4.0)'};
window.PHU=new Set();
function PP(t,s,x,y,r,key,flag,name,role,t0,col=C.cyan,lab='b'){if(IMG[key]){node({x,y,r,img:key,person:false,name,role,col,t0,t1:s.t1+2,lab,fy:key==='ph_sybiha'?.5:.3},t);if(t>=t0)window.PHU.add(PHC[key]);}else PN(t,s,x,y,r,flag,name,role,t0,col,lab);}
const LEAD=[['ph_trump','flag_us','TRUMP','U.S.',C.cyan],['ph_xi','flag_cn','XI','CHINA',C.red],['ph_putin','flag_ru','PUTIN','RUSSIA',C.red]];
function tri(t,s,o={}){const cx=o.cx??W/2,cy=o.cy??H/2+20,R=o.R??300,r=o.r??105;const P3=[[cx,cy-R*.75],[cx-R*1.2,cy+R*.55],[cx+R*1.2,cy+R*.55]];
  P3.forEach((p,i)=>{const L=LEAD[i];PP(t,s,p[0],p[1],r,L[0],L[1],L[2],L[3],s.t0+.1+i*.25,L[4]);});
  [[0,1],[1,2],[2,0]].forEach(([a,b],i)=>link(P3[a],P3[b],t,s.t0+.8+i*.2,s.t1+1,o.col||C.amber,{bend:0}));return P3;}
function sayP(t,s,k,quote,srcs,hl=.4,o={}){const L=typeof k==='number'?LEAD[k]:k;bg(.7);PP(t,s,330,H/2-20,150,L[0],L[1],L[2],L[3],s.t0+.05,L[4]);Q(t,s,quote,srcs,'',hl,{x:600,y:o.y??330,w:1180,size:o.size||50,d:.3});}
function bldg(x,y,h,a,t,t0,dmg=0,col=C.red){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(12,18,30,.92)';ctx.strokeStyle='#cfe6ff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-55,y);ctx.lineTo(x-55,y-h*.82);ctx.lineTo(x-20,y-h);ctx.lineTo(x+20,y-h);ctx.lineTo(x+55,y-h*.82);ctx.lineTo(x+55,y);ctx.closePath();ctx.fill();ctx.stroke();
  for(let r=0;r<12;r++)for(let c=0;c<3;c++){ctx.fillStyle='rgba(120,190,255,.35)';ctx.fillRect(x-40+c*30,y-h*.78+r*h*.062,20,h*.03);}ctx.restore();
  if(dmg&&t>t0){const yy=y-h*.62;burst(x+30,yy,t,t0,110,1.6);smoke(x+30,yy,t,t0+.3,.9);ctx.save();ctx.globalAlpha=a*A(t,t0+.2,.3);ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=24;ctx.fillRect(x+5,yy-30,50,60);ctx.restore();}}
function brk(x,y,w,a,t,col=C.red){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=7;ctx.shadowColor=col;ctx.shadowBlur=18;ctx.beginPath();ctx.moveTo(x-w/2,y-18);ctx.lineTo(x-w/6,y+14);ctx.lineTo(x+w/6,y-14);ctx.lineTo(x+w/2,y+18);ctx.stroke();ctx.restore();}
function cal2(x,y,a,mon,day,col=C.red){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(8,12,20,.9)';rr0(x-150,y-150,300,300,18);ctx.fill();ctx.fillStyle=col;rr0(x-150,y-150,300,80,18);ctx.fill();ctx.fillRect(x-150,y-100,300,30);ctx.restore();txt(mon,x,y-92,{size:46,font:'Inter',weight:800,align:'center',ls:8,a});txt(day,x,y+105,{size:170,align:'center',a,color:C.white});}
function three2one(t,t0,t1){const p=eio(prog(t,t1,t1+.8));[-1,0,1].forEach(i=>{const x=W/2+i*360*(1-p),y=H/2-40;const a=A(t,t0+.2+(i+1)*.2)*(i===0?1:1-p);if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.fillStyle=C.paper;rr0(x-110,y-150,220,300,10);ctx.fill();ctx.fillStyle='#9aa0aa';for(let k=0;k<7;k++)ctx.fillRect(x-80,y-110+k*34,160-(k%3)*30,10);ctx.restore();});
  if(t>t1+.6){txt('ONE JOINT STATEMENT',W/2,H/2+210,{size:72,align:'center',a:A(t,t1+.6),color:C.amber,ls:4});}else txt('3 SEPARATE STATEMENTS?',W/2,H/2+210,{size:60,align:'center',a:A(t,t0+.6)*(1-A(t,t1,.3)),color:C.muted,ls:4});}
function ansC(n,t,s,title,items){bg(.82);num(n,t,s.t0);big([[title,.05,C.white,80]],t,s.t0,{y:300});items.forEach(([lab,col,ok,d],i)=>chip(lab,W/2,470+i*140,t,d??(s.t0+.5+i*.5),col,ok));}
function barH(lab,v,max,x,y,w,t,t0,col,valS){const p=eo(A(t,t0,.8));const a=A(t,t0,.2);if(a<=0)return;txt(lab,x-30,y+14,{size:40,align:'right',a});ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(255,255,255,.08)';ctx.fillRect(x,y-26,w,52);ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=16;ctx.fillRect(x,y-26,w*v/max*p,52);ctx.restore();txt(valS,x+w*v/max*p+24,y+14,{size:40,a,color:col});}

function siren(x,y,a,t){if(a<=0)return;const on=Math.floor(t*3)%2;ctx.save();ctx.globalAlpha=a;ctx.fillStyle=on?C.red:'rgba(255,74,54,.35)';ctx.shadowColor=C.red;ctx.shadowBlur=on?40:5;ctx.beginPath();ctx.arc(x,y,26,Math.PI,0);ctx.lineTo(x+26,y+10);ctx.lineTo(x-26,y+10);ctx.closePath();ctx.fill();ctx.restore();}
function mountain(x,y,w,a,t,col=C.red){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(20,16,14,.85)';ctx.strokeStyle=col;ctx.lineWidth=5;ctx.shadowColor=col;ctx.shadowBlur=16;ctx.beginPath();ctx.moveTo(x-w,y);ctx.lineTo(x-w*.35,y-w*.7);ctx.lineTo(x-w*.1,y-w*.5);ctx.lineTo(x+w*.25,y-w*.85);ctx.lineTo(x+w,y);ctx.closePath();ctx.fill();ctx.stroke();const p=(t*.6)%1;ctx.setLineDash([14,10]);ctx.lineDashOffset=-t*40;ctx.beginPath();ctx.moveTo(x-w*.8,y-10);ctx.lineTo(x-w*.1,y-w*.12);ctx.lineTo(x+w*.4,y-w*.08);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=col;ctx.beginPath();ctx.arc(x+w*.4,y-w*.08,10+4*Math.sin(t*5),0,7);ctx.fill();ctx.restore();}
// ---- explainer-map helpers (NB02 v2) ----
function site(ll,name,sub,t,t0,o={}){const a=A(t,t0,.35);if(a<=0)return;const [x,y]=pr(ll);const col=o.col||C.red;const dx=o.dx??160,dy=o.dy??-120;
 ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=18;ctx.beginPath();ctx.arc(x,y,o.r||9,0,7);ctx.fill();ctx.restore();
 const ph=((t-t0)*0.9)%1;ctx.save();ctx.globalAlpha=a*(1-ph);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,12+ph*46,0,7);ctx.stroke();ctx.restore();
 const k=eo(A(t,t0+.15,.45));const lx=x+dx*k,ly=y+dy*k;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(lx,ly);ctx.stroke();ctx.restore();
 const ab=A(t,t0+.45,.3);if(ab<=0)return;const fs=o.size||42;ctx.save();ctx.font=`700 ${fs}px Oswald`;const w1=ctx.measureText(name).width;ctx.font=`600 ${Math.max(20,Math.round(fs*.52))}px Inter`;const w2=sub?ctx.measureText(sub).width:0;ctx.restore();
 const bw=Math.max(w1,w2)+40,bh=sub?fs*2.0:fs*1.35;const bx=dx>=0?lx:lx-bw,by=ly-bh/2;
 const gw=bw*eo(A(t,t0+.45,.45));const gx=dx>=0?bx:bx+bw-gw;ctx.save();ctx.globalAlpha=ab;ctx.fillStyle='rgba(6,10,18,.86)';ctx.fillRect(gx,by,gw,bh);ctx.fillStyle=col;ctx.fillRect(dx>=0?bx:bx+bw-6,by,6,bh);ctx.restore();
 ctx.save();ctx.beginPath();ctx.rect(gx,by,gw,bh);ctx.clip();txt(name,bx+20,by+fs*1.05,{size:fs,a:ab});if(sub)txt(sub,bx+20,by+fs*1.72,{size:Math.max(20,Math.round(fs*.52)),font:'Inter',weight:600,a:ab,color:'rgba(220,228,240,.85)'});ctx.restore();}
function cname(ll,n,t,t0,o={}){const [x,y]=pr(ll);txt(n,x,y,{size:o.size||40,align:'center',ls:o.ls??8,a:A(t,t0,.4)*(o.a??.9),color:o.col||'rgba(255,255,255,.9)'});}
const FLAGOF={'616':'flag_pl','804':'flag_ua','643':'flag_ru','364':'flag_ir','682':'flag_sa','887':'flag_ye','414':'flag_kw','048':'flag_bh','376':'flag_il','250':'flag_fr','826':'flag_gb','276':'flag_de'};
function fbbox(f){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const g=f.geometry;const polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;polys.forEach(p=>p[0].forEach(c=>{const [x,y]=pr(c);if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}));return [x0,y0,x1,y1];}
function flagfill(id,a){const f=byId[id];const im=IMG[FLAGOF[id]];if(!f||!im||a<=0)return;const [x0,y0,x1,y1]=fbbox(f);if(x1<-50||x0>W+50||y1<-50||y0>H+50)return;ctx.save();ctx.beginPath();path(f);ctx.clip();const big=(x1-x0)/W;ctx.globalAlpha=a*(big>2.2?.45:big>1.2?.75:1);ctx.drawImage(im,x0,y0,x1-x0,y1-y0);ctx.restore();}
function hl(id,t,t0,col,fill,o={}){const a=A(t,t0,.5);if(FLAGOF[id]&&o.flag!==false){flagfill(id,a*(o.fa??.6));outline(id,a,col);}else outline(id,a,col,fill);}
function strike(from,to,t,t0,dur,o={}){if(t<t0)return;const col=o.col||C.red;const p=Math.min(1,(t-t0)/dur);const a=pr(from),b=pr(to);const d=Math.hypot(b[0]-a[0],b[1]-a[1]);const nx=-(b[1]-a[1])/(d||1),ny=(b[0]-a[0])/(d||1);const bend=(o.bend??.22)*d;const cx=(a[0]+b[0])/2+nx*bend*(o.side??-1)*-1,cy=(a[1]+b[1])/2-Math.abs(ny*bend)-(o.lift??0);
 const q=u=>[(1-u)*(1-u)*a[0]+2*(1-u)*u*cx+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*cy+u*u*b[1]];const e=eio(p);const end=o.stop??1;const ee=Math.min(e,end);
 ctx.save();ctx.strokeStyle=o.png?'rgba(230,235,245,.55)':col;ctx.lineWidth=o.png?3:(o.w||4);if(o.dash)ctx.setLineDash(o.dash);ctx.shadowColor=col;ctx.shadowBlur=12;ctx.globalAlpha=o.a??1;ctx.beginPath();for(let i=0;i<=48;i++){const [x,y]=q(ee*i/48);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();ctx.restore();
 if(e<end){const [x,y]=q(ee),[x2,y2]=q(Math.min(1,ee+.01));const ang=Math.atan2(y2-y,x2-x);const im=o.png?IMG['flagw_'+o.png]:null;if(im){const Lw=o.L||150,h=Lw*im.height/im.width;ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(-Lw*.52,0,0,-Lw*.52,0,Lw*.22);g.addColorStop(0,'rgba(255,220,140,.95)');g.addColorStop(1,'rgba(255,90,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(-Lw*.52,0,Lw*.22,0,7);ctx.fill();ctx.globalCompositeOperation='source-over';ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=10;ctx.scale(-1,1);ctx.drawImage(im,-Lw/2,-h/2,Lw,h);ctx.restore();}else wMissile(x,y,ang,o.L||(o.sc?o.sc*36:46),{col,wings:o.wings!==false});}else{const [hx,hy]=q(end);if(o.intercept){if(t<t0+dur*(end/1)+1.2){burst(hx,hy,t,t0+dur*end,o.r||55,1);}}else if(!o.noHit)burst(hx,hy,t,t0+dur*end,o.r||70,1.3);}
 if(o.lab&&p>.5){const [mx,my]=q(.5);txt(o.lab,mx,my-22,{size:o.ls||24,font:'Inter',weight:800,align:'center',ls:2,a:A(t,t0+dur*.5,.3),color:col});}}
function dist(l1,l2,lab,t,t0,o={}){const a=pr(l1),b=pr(l2);const k=eo(A(t,t0,.7));if(k<=0)return;const ex=a[0]+(b[0]-a[0])*k,ey=a[1]+(b[1]-a[1])*k;const col=o.col||'#ffffff';ctx.save();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.setLineDash([10,7]);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(ex,ey);ctx.stroke();ctx.setLineDash([]);const ang=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2;[[a[0],a[1]],[ex,ey]].forEach(([x,y])=>{ctx.beginPath();ctx.moveTo(x+Math.cos(ang)*12,y+Math.sin(ang)*12);ctx.lineTo(x-Math.cos(ang)*12,y-Math.sin(ang)*12);ctx.stroke();});ctx.restore();
 if(k>.98){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2+(o.dy??-30);ctx.save();ctx.font='800 26px Inter';const w=ctx.measureText(lab).width+28;ctx.restore();ctx.save();ctx.globalAlpha=A(t,t0+.7,.3);ctx.fillStyle='rgba(6,10,18,.9)';ctx.fillRect(mx-w/2,my-22,w,36);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.strokeRect(mx-w/2,my-22,w,36);ctx.restore();txt(lab,mx,my+5,{size:26,font:'Inter',weight:800,align:'center',a:A(t,t0+.7,.3),color:col});}}
function vstack(items,t,y0=H/2-120,gap=120){items.forEach(([lab,col,ok,t0],i)=>chip(lab,W/2,y0+i*gap,t,t0,col,ok));}
// ---- weapon motion graphics (own vector art, no copyrighted images) ----
function wMissile(x,y,ang,L,o={}){const col=o.col||C.red;const IM=IMG.flagw_bm;if(IM){ctx.save();ctx.translate(x,y);ctx.rotate(ang);const h=L*IM.height/IM.width;const fl=L*(.4+.12*Math.sin((window.T_||0)*40));const g=ctx.createLinearGradient(-L*.5,0,-L*.5-fl,0);g.addColorStop(0,'rgba(255,240,180,1)');g.addColorStop(.35,'rgba(255,150,40,.9)');g.addColorStop(1,'rgba(255,60,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-L*.48,-h*.22);ctx.quadraticCurveTo(-L*.5-fl,0,-L*.48,h*.22);ctx.fill();ctx.shadowColor=col;ctx.shadowBlur=14;ctx.drawImage(IM,-L/2,-h/2,L,h);ctx.restore();return;}ctx.save();ctx.translate(x,y);ctx.rotate(ang);const w=L*.11;
 if(o.flame!==false){const fl=L*(.35+.12*Math.sin((window.T_||0)*40));const g=ctx.createLinearGradient(-L*.5,0,-L*.5-fl,0);g.addColorStop(0,'rgba(255,240,180,1)');g.addColorStop(.35,'rgba(255,150,40,.9)');g.addColorStop(1,'rgba(255,60,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-L*.5,-w*.55);ctx.quadraticCurveTo(-L*.5-fl,0,-L*.5,w*.55);ctx.fill();}
 const bg=ctx.createLinearGradient(0,-w,0,w);bg.addColorStop(0,'#f2f4f7');bg.addColorStop(.5,'#c9ced6');bg.addColorStop(1,'#7d8591');ctx.fillStyle=bg;ctx.beginPath();ctx.moveTo(-L*.5,-w/2);ctx.lineTo(L*.28,-w/2);ctx.quadraticCurveTo(L*.5,-w*.15,L*.5,0);ctx.quadraticCurveTo(L*.5,w*.15,L*.28,w/2);ctx.lineTo(-L*.5,w/2);ctx.closePath();ctx.fill();
 ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(L*.3,-w*.47);ctx.quadraticCurveTo(L*.5,-w*.12,L*.5,0);ctx.quadraticCurveTo(L*.5,w*.12,L*.3,w*.47);ctx.closePath();ctx.fill();
 ctx.fillStyle='#5b636e';[[-1],[1]].forEach(([s])=>{ctx.beginPath();ctx.moveTo(-L*.5,s*w/2);ctx.lineTo(-L*.38,s*w/2);ctx.lineTo(-L*.5,s*w*1.35);ctx.closePath();ctx.fill();});
 if(o.wings){ctx.fillStyle='#8c939d';[[-1],[1]].forEach(([s])=>{ctx.beginPath();ctx.moveTo(-L*.05,s*w/2);ctx.lineTo(L*.08,s*w/2);ctx.lineTo(-L*.12,s*w*2.2);ctx.closePath();ctx.fill();});}
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(-L*.1,-w/2,L*.03,w);ctx.restore();}
function wRadar(x,y,s,t,o={}){const IM=IMG.flagw_radar;ctx.save();ctx.translate(x,y);const sw=(t*1.6)%(Math.PI*2);const R=s*1.9;const g=ctx.createRadialGradient(0,-s*.5,0,0,-s*.5,R);g.addColorStop(0,'rgba(95,227,255,.22)');g.addColorStop(1,'rgba(95,227,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,-s*.5);ctx.arc(0,-s*.5,R,sw-.25,sw+.25);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(95,227,255,.18)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,-s*.5,R,0,7);ctx.stroke();
 if(IM){const wd=s*1.6,ht=wd*IM.height/IM.width;ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=10;ctx.drawImage(IM,-wd/2,-ht,wd,ht);}ctx.restore();}
function wLauncher(x,y,s,o={}){const IM=IMG.flagw_launcher;if(!IM)return;ctx.save();ctx.translate(x,y);if(o.flip)ctx.scale(-1,1);const ht=s*1.5,wd=ht*IM.width/IM.height;ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=10;ctx.drawImage(IM,-wd/2,-ht,wd,ht);ctx.restore();}
function smokeTrail(pts,a){ctx.save();pts.forEach(([x,y],i)=>{const k=i/pts.length;ctx.globalAlpha=a*k*.35;ctx.fillStyle='#cfd5dd';ctx.beginPath();ctx.arc(x,y,3+k*5,0,7);ctx.fill();});ctx.restore();}
// ballistic attack with radar detection + interceptor kill. from/to are lon/lat; returns nothing
function bmAttack(from,to,t,t0,o={}){const dur=o.dur||2.6;const a=pr(from),b=pr(to);const kill=o.kill??.82;const H0=Math.hypot(b[0]-a[0],b[1]-a[1])*(o.h??.55);
 const q=u=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-Math.sin(Math.PI*u)*H0];
 const p=Math.min(1,Math.max(0,(t-t0)/dur));const up=o.intercept===false?p:Math.min(p,kill);
 if(t>=t0){const pts=[];for(let i=0;i<=36;i++)pts.push(q(up*i/36));smokeTrail(pts,1);ctx.save();ctx.strokeStyle='rgba(255,90,60,.55)';ctx.setLineDash([10,8]);ctx.lineWidth=2;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.restore();
  if(p<(o.intercept===false?1:kill)){const [x,y]=q(up),[x2,y2]=q(Math.min(1,up+.01));wMissile(x,y,Math.atan2(y2-y,x2-x),o.L||96,{col:C.red});}}
 if(o.intercept===false){if(p>=1)burst(b[0],b[1],t,t0+dur,90,1.5);return;}
 // radar + launcher near target
 const ppd0=256*Math.pow(2,o.z??5.75)/360,ppd=Math.hypot(...[0,1].map(i=>pr([to[0]+1,to[1]])[i]-b[i])),zk=ppd/ppd0;
 const rll=[to[0]+(o.rdx??-140)/ppd0,to[1]-(o.rdy??110)/ppd0],lll=[to[0]+(o.ldx??130)/ppd0,to[1]-(o.ldy??120)/ppd0];const [rx,ry]=pr(rll),[lx,ly]=pr(lll);const aa=A(t,t0-.6,.4);if(aa>0){ctx.save();ctx.globalAlpha=aa;wRadar(rx,ry,(o.rs||95)*zk,t);wLauncher(lx,ly,(o.ls||85)*zk,{flip:o.flip});pill('RADAR',rx,ry+26*zk,1,C.cyan,18);pill(o.ln||'PATRIOT',lx,ly+26*zk,1,C.cyan,18);ctx.restore();}
 const td=t0+dur*.45;if(t>td&&t<t0+dur*kill+.6){const [mx,my]=q(Math.min(up,kill));ctx.save();ctx.globalAlpha=.8*A(t,td,.2);ctx.strokeStyle='#5fe3ff';ctx.lineWidth=2;ctx.setLineDash([4,6]);ctx.beginPath();ctx.moveTo(rx,ry-80*zk);ctx.lineTo(mx,my);ctx.stroke();ctx.restore();if(t<td+.8)txt('TRACKING',rx,ry-150,{size:20,font:'Inter',weight:800,align:'center',color:'#5fe3ff',a:A(t,td,.2),ls:3});}
 const tl=t0+dur*.58,tk=t0+dur*kill;if(t>tl){const [kx,ky]=q(kill);const u=Math.min(1,(t-tl)/(tk-tl));const sx=lx-10*zk,sy=ly-110*zk;const cx=sx+(kx-sx)*u,cy=sy+(ky-sy)*u-Math.sin(Math.PI*u)*60;if(u<1){const nx=sx+(kx-sx)*(u+.02),ny=sy+(ky-sy)*(u+.02)-Math.sin(Math.PI*(u+.02))*60;smokeTrail(Array.from({length:14},(_,i)=>{const v=u*i/14;return [sx+(kx-sx)*v,sy+(ky-sy)*v-Math.sin(Math.PI*v)*60];}),1);wMissile(cx,cy,Math.atan2(ny-cy,nx-cx),56,{col:C.cyan});}
  else{burst(kx,ky,t,tk,110,1.6);if(t<tk+1.6)txt('INTERCEPTED',kx,ky-80,{size:30,align:'center',color:'#5fe3ff',a:A(t,tk,.15)*(1-A(t,tk+1.2,.4)),ls:4});}}}
Object.assign(PL,{nlip:[22.817,50.433],bilgoraj:[22.72,50.54],nisko:[22.14,50.52],bordA:[23.6,50.26],bordB:[23.6,50.25],bordC:[23.27,50.05],lublin:[22.57,51.25],jizan:[42.9,17.2],khuz:[48.6,30.7],bushehr:[51.2,28.4],gulfoman:[57.6,25.3],rudnik:[22.247,50.444],mlod:[22.75,50.12],ndeba:[21.75,50.42],rzeszow:[22.0,50.04],warsaw:[21.01,52.23],lviv:[24.03,49.84],engels:[46.21,51.48],krih:[33.39,47.91],bryansk:[34.36,53.24],hodeidah:[42.95,14.80],sanaa:[44.21,15.35],riyadh:[46.68,24.71],kafd:[46.64,24.765],alisalem:[47.52,29.35],nsab:[50.61,26.21],qeshm:[55.9,26.85],israel:[34.85,31.9],brussels:[4.35,50.85],kyivC:[30.52,50.45]});
const KH='Kh-101 path (approx., illustrative)';
// ---- NB03 helpers ----
// real DVIDS cutout (MV Roy P. Benavidez, U.S. Navy MSC) used as an ILLUSTRATIVE cargo ship; anchored to lon/lat, scales with zoom
function fireG(x,y,r,t,a){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const f=.75+.25*Math.sin(t*(11+i*3)+i);const g=ctx.createRadialGradient(x+(i-2)*r*.18,y-r*.15*i,0,x+(i-2)*r*.18,y-r*.15*i,r*f);g.addColorStop(0,`rgba(255,230,150,${.55*a})`);g.addColorStop(.4,`rgba(255,120,30,${.35*a})`);g.addColorStop(1,'rgba(255,60,10,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x+(i-2)*r*.18,y-r*.15*i,r*f,0,7);ctx.fill();}ctx.restore();}
function shipP(ll,t,w,o={}){const im=IMG.flagw_ship;if(!im)return;const [x,y]=pr(ll);const k=o.z!=null?Math.pow(2,Z-o.z):1;const ww=w*k,hh=ww*im.height/im.width;const a=o.a??1;if(a<=0)return;
 ctx.save();ctx.globalAlpha=a*.5;ctx.fillStyle='rgba(0,0,0,.6)';ctx.beginPath();ctx.ellipse(x,y,ww*.5,hh*.12,0,0,7);ctx.fill();ctx.restore();
 ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);if(o.flip)ctx.scale(-1,1);ctx.shadowColor='rgba(0,0,0,.85)';ctx.shadowBlur=14;ctx.drawImage(im,-ww/2,-hh*.92,ww,hh);ctx.restore();
 if(o.fire!=null&&t>o.fire){const fx=x+(o.flip?1:-1)*ww*.08,fy=y-hh*.55;fireG(fx,fy,Math.max(18,ww*.16),t,a*A(t,o.fire,.4));smoke(fx,fy-hh*.15,t,o.fire,a);}
 if(o.lab)pill(o.lab,x,y+Math.max(34,hh*.35),a*A(t,o.lt??0,.3),o.col||C.red,o.ls||26);}
function ILL(a=1,s='Illustrative ship graphic · DVIDS cutout'){txt(s,W-60,H-44,{size:16,font:'Inter',weight:600,align:'right',color:'#9aa4b6',a});}
function claim(s,x,y,t,t0,col=C.amber){pill(s,x,y,A(t,t0,.3),col,30);}
function zone(ll,rkm,t,t0,col=C.amber,lab){const a=A(t,t0,.5);if(a<=0)return;const [x,y]=pr(ll);const [x2]=pr([ll[0]+rkm/(111*Math.cos(ll[1]*Math.PI/180)),ll[1]]);const r=Math.abs(x2-x)*eo(A(t,t0,.8));ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(255,177,43,.13)';ctx.strokeStyle=col;ctx.lineWidth=3;ctx.setLineDash([12,8]);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.stroke();ctx.restore();if(lab)pill(lab,x,y-r-28,A(t,t0+.6,.3),col,28);}
function heli(x,y,ang,sc,a,t){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.rotate(ang);ctx.scale(sc,sc);ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=14;ctx.beginPath();ctx.ellipse(0,0,16,8,0,0,7);ctx.fill();ctx.fillRect(-34,-2,22,4);ctx.fillRect(-36,-8,4,16);ctx.strokeStyle=C.red;ctx.lineWidth=2.5;ctx.rotate(t*30);ctx.beginPath();ctx.moveTo(-26,0);ctx.lineTo(26,0);ctx.moveTo(0,-26);ctx.lineTo(0,26);ctx.stroke();ctx.restore();}
function route(pts,t,t0,dur,col='#ffffff',o={}){const P2=pts.map(pr);const k=eo(A(t,t0,dur));if(k<=0)return null;let L=0;const seg=[];for(let i=1;i<P2.length;i++){const d=Math.hypot(P2[i][0]-P2[i-1][0],P2[i][1]-P2[i-1][1]);seg.push(d);L+=d;}let d=L*k;ctx.save();ctx.strokeStyle=col;ctx.lineWidth=o.w||3.5;ctx.setLineDash(o.dash||[12,9]);ctx.shadowColor=col;ctx.shadowBlur=10;ctx.beginPath();ctx.moveTo(...P2[0]);let hx=P2[0][0],hy=P2[0][1],an=0;
 for(let i=0;i<seg.length;i++){const q=Math.min(1,d/seg[i]);hx=P2[i][0]+(P2[i+1][0]-P2[i][0])*q;hy=P2[i][1]+(P2[i+1][1]-P2[i][1])*q;an=Math.atan2(P2[i+1][1]-P2[i][1],P2[i+1][0]-P2[i][0]);ctx.lineTo(hx,hy);d-=seg[i];if(d<=0)break;}ctx.stroke();ctx.restore();
 if(o.arrow!==false&&k<1){ctx.save();ctx.translate(hx,hy);ctx.rotate(an);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-8,-9);ctx.lineTo(-8,9);ctx.closePath();ctx.fill();ctx.restore();}return [hx,hy,an,k];}
function personQ(t,s,flag,name,role,quote,srcs,col=C.cyan,o={}){bg(o.bg??.72);if(o.ph)PP(t,s,330,H/2-20,150,o.ph,flag,name,role,s.t0+.05,col);else N(t,s,330,H/2-20,150,flag,name,role,s.t0+.05,col);Q(t,s,quote,srcs,'',.3,{x:600,y:o.y??330,w:1180,size:o.size||54});}
const BALT=['246','752','233','428','440','616','643'];
function baltFlags(t,t0,fa=.5){hl('246',t,t0,C.cyan,'',{fa});hl('233',t,t0,C.cyan,'',{fa});hl('643',t,t0,C.red,'',{fa:fa*.6});}

const OBL=[[24.03,49.84],[25.33,50.75],[26.25,50.62],[28.66,50.25],[30.52,50.45],[31.29,51.5],[34.8,50.91],[36.23,49.99],[34.55,49.59],[32.06,49.44],[28.47,49.23],[26.99,49.42],[25.59,49.55],[24.71,48.92],[22.29,48.62],[25.94,48.29],[32.26,48.51],[35.05,48.46],[35.14,47.84],[32.0,46.97],[30.73,46.48],[32.62,46.64],[37.56,48.72]];
function APX(s='Illustrative graphic',a=.75){txt(s,W-60,H-44,{size:16,font:'Inter',weight:600,align:'right',a});}
function ping(ll,t,t0,col=C.red,R=60){if(t<t0)return;const [x,y]=pr(ll);for(let k=0;k<2;k++){const ph=((t-t0)*.8+k*.5)%1;ctx.save();ctx.globalAlpha=(1-ph)*.8;ctx.strokeStyle=col;ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,R*(.3+ph),0,7);ctx.stroke();ctx.restore();}}
// drone salvo along a curve, real Shahed-type cutout (Russian drones)
function drones(from,to,t,t0,n,o={}){for(let i=0;i<n;i++){const off=(i-(n-1)/2)*(o.sp||.35);strike([from[0]+off,from[1]-off*.4],[to[0]+off*.08,to[1]+off*.05],t,t0+i*(o.gap||.35),o.dur||2.2,{png:'shahed',L:o.L||120,bend:o.bend??.12,col:o.col||C.red,intercept:o.intercept,stop:o.stop,noHit:o.noHit,r:o.r});}}
function pimg(key,x,y,w,a=1,o={}){const im=IMG[key];if(!im||a<=0)return;const h=w*im.height/im.width;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);if(o.rot)ctx.rotate(o.rot);if(o.shadow!==false){ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=24;ctx.shadowOffsetY=10;}ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore();}
function subT(str,t,t0,a=1){const al=A(t,t0,.3)*a;if(al<=0)return;ctx.save();ctx.globalAlpha=al*.78;ctx.fillStyle='#000';rr(W/2-760,H-205,1520,96,12);ctx.fill();ctx.restore();txt(str,W/2,H-143,{size:40,font:'Inter',weight:700,align:'center',a:al,color:C.white});}
function hudLabel(s,x,y,t,t0,col=C.red){pill(s,x,y,A(t,t0),col,30);}
// nationwide alert: every oblast centre lights up, one after another
function alerts(t,t0,col=C.red,a=1){OBL.forEach((p,i)=>{const tt=t0+i*.07;if(t<tt)return;const [x,y]=pr(p);const k=A(t,tt,.25)*a;ctx.save();ctx.globalAlpha=k;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=18;ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fill();ctx.restore();const ph=((t-tt)*.9)%1;ctx.save();ctx.globalAlpha=k*(1-ph)*.7;ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,8+ph*36,0,7);ctx.stroke();ctx.restore();});}
// four-strike timeline strip at the bottom (Aug 2024 · Jun 2025 · Aug 2026 · Nov 2026)
function uaRoute(from,to,t,t0,dur,o={}){strike(from,to,t,t0,dur,{col:o.col||C.cyan,dash:[12,9],noHit:o.noHit??false,bend:o.bend??.12,w:3,lab:o.lab,r:o.r||50,a:o.a});}

// ===== NEW STYLE OVERRIDES: no boxes, no ✕ =====
function chip(s,x,y,t,t0,col=C.red,ok=false){if(A(t,t0,.2)<=0)return;(window._CH=window._CH||[]).push([s,x,y,t,t0,col]);}
function chipDraw(s,x,y,t,t0,col){const a=A(t,t0,.2);if(a<=0)return;const k=1+.15*(1-eo(A(t,t0,.3)));ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(k,k);ctx.font='700 54px Oswald';ctx.letterSpacing='2px';ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(0,0,0,.92)';ctx.shadowBlur=26;ctx.shadowOffsetY=5;ctx.fillStyle='#fff';ctx.fillText(s,0,0);const tw=ctx.measureText(s).width;ctx.shadowBlur=8;ctx.shadowOffsetY=0;ctx.shadowColor=col;ctx.fillStyle=col;const u=eo(A(t,t0+.12,.4));ctx.fillRect(-tw/2*u,34,tw*u,6);ctx.restore();}
function chipFlush(){const L=window._CH||[];window._CH=[];const G=window._TG||[];window._TG=[];if(L.length){let best=L[0];L.forEach(c=>{if(c[4]>=best[4])best=c;});chipDraw(best[0],W/2,H-170,best[3],best[4],best[5]);}else if(G.length){tagDraw(...G[G.length-1]);}}
function vstack(items,t,y0=H/2-120,gap=120){items.forEach(([lab,col,ok,t0],i)=>chip(lab,W/2,y0+i*gap*.82,t,t0,col,ok));}
function tag(str,t,t0,col=C.amber,o={}){(window._TG=window._TG||[]).push([str,t,t0,col,o]);}
function tagDraw(str,t,t0,col=C.amber,o={}){const a=Math.min(A(t,t0,.25),1-A(t,t0+4.2,.5));if(a<=0)return;const x=o.x??96,y=o.y??130;const p=eo(A(t,t0,.45));ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=10;ctx.fillRect(x-22,y-40,6,o.sub?78:46);ctx.restore();ctx.save();ctx.beginPath();ctx.rect(x-10,y-60,1600*p,140);ctx.clip();ctx.shadowColor='rgba(0,0,0,.9)';ctx.shadowBlur=18;txt(str,x,y,{size:40,ls:3,a,color:C.white});if(o.sub)txt(o.sub,x,y+36,{size:22,font:'Inter',weight:700,color:'#e6ebf2',a:a*A(t,t0+.25,.3),ls:1});ctx.restore();}

const ADM={"Kaliningrad":[[[21.375, 55.29], [21.406, 55.272], [21.468, 55.211], [21.504, 55.194], [21.605, 55.192], [21.646, 55.181], [21.716, 55.149], [21.733, 55.136], [21.751, 55.128], [21.82, 55.119], [21.854, 55.102], [21.873, 55.095], [21.909, 55.09], [21.933, 55.08], [21.943, 55.078], [21.951, 55.08], [21.977, 55.092], [22.003, 55.093], [22.015, 55.088], [22.019, 55.077], [22.019, 55.061], [22.028, 55.044], [22.05, 55.034], [22.077, 55.029], [22.1, 55.03], [22.118, 55.038], [22.13, 55.047], [22.143, 55.055], [22.251, 55.071], [22.27, 55.07], [22.436, 55.058], [22.541, 55.076], [22.565, 55.068], [22.571, 55.064], [22.581, 55.058], [22.592, 55.038], [22.608, 54.992], [22.622, 54.97], [22.633, 54.958], [22.65, 54.953], [22.706, 54.953], [22.716, 54.951], [22.722, 54.947], [22.729, 54.94], [22.739, 54.934], [22.752, 54.931], [22.741, 54.918], [22.749, 54.91], [22.809, 54.894], [22.821, 54.885], [22.829, 54.873], [22.844, 54.832], [22.848, 54.814], [22.846, 54.796], [22.833, 54.779], [22.818, 54.769], [22.787, 54.756], [22.773, 54.742], [22.765, 54.737], [22.747, 54.732], [22.737, 54.726], [22.728, 54.725], [22.725, 54.723], [22.723, 54.719], [22.725, 54.714], [22.728, 54.709], [22.727, 54.705], [22.705, 54.687], [22.701, 54.68], [22.701, 54.669], [22.707, 54.646], [22.708, 54.636], [22.704, 54.618], [22.682, 54.57], [22.675, 54.492], [22.68, 54.453], [22.707, 54.419], [22.767, 54.356], [22.698, 54.343], [22.51, 54.349], [22.277, 54.356], [21.999, 54.365], [21.721, 54.373], [21.287, 54.387], [20.93, 54.398], [20.641, 54.407], [20.352, 54.416], [19.965, 54.428], [19.758, 54.434], [19.68, 54.437], [19.631, 54.447], [19.61, 54.457], [19.61, 54.457], [19.626, 54.461], [19.626, 54.468], [19.734, 54.526], [19.832, 54.598], [19.883, 54.656], [19.889, 54.66], [19.893, 54.661], [19.896, 54.662], [19.9, 54.667], [19.901, 54.672], [19.899, 54.683], [19.9, 54.688], [19.906, 54.695], [19.915, 54.703], [19.93, 54.719], [19.956, 54.757], [19.962, 54.773], [19.959, 54.797], [19.952, 54.816], [19.926, 54.867], [19.922, 54.877], [19.921, 54.89], [19.934, 54.917], [19.941, 54.934], [19.957, 54.952], [19.977, 54.965], [19.996, 54.968], [20.022, 54.951], [20.034, 54.948], [20.075, 54.954], [20.144, 54.952], [20.206, 54.958], [20.366, 54.946], [20.407, 54.952], [20.482, 54.976], [20.634, 55.049], [20.808, 55.176], [20.822, 55.181], [20.925, 55.283], [20.989, 55.273], [20.99, 55.27], [20.952, 55.255], [20.941, 55.249], [20.943, 55.245], [20.943, 55.245], [20.937, 55.238], [20.913, 55.233], [20.903, 55.226], [20.906, 55.219], [20.895, 55.216], [20.891, 55.213], [20.888, 55.206], [20.884, 55.198], [20.877, 55.192], [20.861, 55.181], [20.853, 55.174], [20.835, 55.152], [20.824, 55.143], [20.774, 55.114], [20.688, 55.051], [20.558, 54.982], [20.549, 54.978], [20.54, 54.977], [20.533, 54.974], [20.531, 54.965], [20.534, 54.96], [20.541, 54.952], [20.55, 54.945], [20.558, 54.941], [20.577, 54.939], [20.764, 54.948], [20.805, 54.941], [20.86, 54.911], [20.969, 54.9], [21.039, 54.904], [21.051, 54.91], [21.056, 54.914], [21.066, 54.91], [21.076, 54.903], [21.079, 54.9], [21.091, 54.902], [21.097, 54.905], [21.101, 54.91], [21.106, 54.914], [21.19, 54.927], [21.23, 54.939], [21.243, 54.961], [21.236, 54.981], [21.219, 55.013], [21.195, 55.135], [21.192, 55.143], [21.192, 55.147], [21.183, 55.169], [21.181, 55.171], [21.181, 55.193], [21.183, 55.202], [21.189, 55.208], [21.202, 55.214], [21.21, 55.211], [21.217, 55.205], [21.223, 55.201], [21.237, 55.201], [21.249, 55.201], [21.259, 55.205], [21.268, 55.212], [21.271, 55.22], [21.273, 55.233], [21.272, 55.244], [21.268, 55.249], [21.35, 55.288], [21.375, 55.29]]]};
function oblast(name,t,t0,col=C.red,fa=.32){const a=A(t,t0,.5);if(a<=0)return;ctx.save();ctx.beginPath();ADM[name].forEach(r=>{r.forEach((p,i)=>{const [x,y]=pr(p);i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.closePath();});ctx.globalAlpha=a*fa;ctx.fillStyle=col;ctx.fill();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=4;ctx.shadowColor=col;ctx.shadowBlur=18;ctx.setLineDash([]);ctx.stroke();ctx.restore();}
function endcard(t,t0){const a=A(t,t0,.5);ctx.save();ctx.globalAlpha=a*.86;const g=ctx.createRadialGradient(W/2,H/2-40,60,W/2,H/2,1100);g.addColorStop(0,'#13294d');g.addColorStop(1,'#050a16');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();const im=IMG['flagx_logo'];if(im){const k=eob(A(t,t0+.2,.7));const w=300*k;ctx.save();ctx.globalAlpha=A(t,t0+.2,.4);ctx.translate(W/2,H/2-170);ctx.rotate((1-k)*-1.2);ctx.shadowColor='rgba(255,180,40,.5)';ctx.shadowBlur=40;ctx.drawImage(im,-w/2,-w/2,w,w);ctx.restore();}
 txt('NORTHBOUND',W/2,H/2+75,{size:118,align:'center',ls:22,a:A(t,t0+.6,.4),color:C.white});txt('WHAT CHANGED, AND WHAT IT MEANS FOR YOU',W/2,H/2+140,{size:30,font:'Inter',weight:800,align:'center',ls:6,a:A(t,t0+.9,.4),color:C.amber});
 const t2=at('Subscribe, so you don\'t miss');const b=A(t,t2,.3);if(b>0){const k=eob(A(t,t2,.45));const pulse=1+.03*Math.sin(Math.max(0,t-t2-.6)*6);ctx.save();ctx.globalAlpha=b;ctx.translate(W/2,H/2+250);ctx.scale(k*pulse,k*pulse);ctx.fillStyle='#e8322c';ctx.shadowColor='rgba(232,50,44,.6)';ctx.shadowBlur=30;rr(-200,-46,400,92,46);ctx.fill();ctx.restore();txt('SUBSCRIBE',W/2,H/2+250+16,{size:46,align:'center',ls:6,a:b,color:'#fff'});}}
function kin(str,x,y,t,t0,t1,size=140,col=C.white,o={}){if(t<t0||t>t1+.35)return;const a=Math.min(A(t,t0,.18),1-A(t,t1,.3));const k=1+.18*(1-eo(A(t,t0,.28)));ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(k,k);ctx.font=`700 ${size}px Oswald`;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';ctx.shadowColor='rgba(0,0,0,.85)';ctx.shadowBlur=28;ctx.shadowOffsetY=6;ctx.fillStyle=col;if(o.ls)ctx.letterSpacing=o.ls+'px';ctx.fillText(str,0,0);ctx.restore();}
function callout(x1,y1,x2,y2,lx,ly,lab,t,t0,t1,col=C.amber,sub){if(t<t0||t>t1+.4)return;const a=Math.min(A(t,t0,.2),1-A(t,t1,.35));const k=eo(A(t,t0,.6));ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=5;ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=12;const cx=(x1+x2)/2,cy=(y1+y2)/2,rx=(x2-x1)/2,ry=(y2-y1)/2;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,-Math.PI/2,-Math.PI/2+Math.PI*2*k);ctx.stroke();const k2=eo(A(t,t0+.45,.35));if(k2>0){const sx=cx,sy=cy-ry;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+(lx-sx)*k2,sy+(ly-sy)*k2);ctx.stroke();}ctx.restore();if(A(t,t0+.7,.25)>0){kin(lab,lx,ly-34,t,t0+.7,t1,64,col,{align:'left'});if(sub)txt(sub,lx,ly+26,{size:26,font:'Inter',weight:700,color:C.white,a:a*A(t,t0+.9,.3)});}}
function lowerThird(name,role,t,t0,t1,col=C.cyan){if(t<t0||t>t1+.4)return;const a=1-A(t,t1,.35);const k=eo(A(t,t0,.45));const x=120,y=H-250,w=760;ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.fillRect(x,y,10,108*k);ctx.fillStyle='rgba(6,10,18,.82)';ctx.fillRect(x+10,y,w*k,108);ctx.restore();if(k>.6){txt(name,x+40,y+40,{size:46,font:'Oswald',weight:700,color:C.white,a:a*A(t,t0+.3,.25),ls:2});txt(role,x+40,y+84,{size:24,font:'Inter',weight:800,color:col,a:a*A(t,t0+.4,.25),ls:4});}}
// ---- NB09 helpers ----
function kalR(t,t0,o={}){ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle='rgba(70,80,95,.36)';ctx.fillRect(0,0,W,H);ctx.restore();oblast('Kaliningrad',t,t0,o.col||C.red,o.fa??.26);if(o.pin!==false)pin(PL.kal,t,t0+.3,o.pcol||'#ffd23f');}
function pin(ll,t,t0,col='#ffd23f',R=110){const a=A(t,t0,.3);if(a<=0)return;const [x,y]=pr(ll);for(let k=0;k<3;k++){const ph=((t-t0)*.7+k/3)%1;ctx.save();ctx.globalAlpha=a*(1-ph)*.9;ctx.strokeStyle=col;ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,y,20+ph*R,0,7);ctx.stroke();ctx.restore();}ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=30;ctx.beginPath();ctx.arc(x,y,16,0,7);ctx.fill();ctx.fillStyle='#0b0f18';ctx.beginPath();ctx.arc(x,y,6,0,7);ctx.fill();ctx.restore();}
function ringKm(ll,km,t,t0,col=C.red,o={}){const a=A(t,t0,.5);if(a<=0)return;const k=eo(A(t,t0,.9));ctx.save();ctx.globalAlpha=a*(o.a??.9);ctx.strokeStyle=col;ctx.lineWidth=o.w||4;ctx.setLineDash(o.dash||[14,10]);ctx.lineDashOffset=-t*20;ctx.shadowColor=col;ctx.shadowBlur=14;ctx.beginPath();for(let i=0;i<=90*k;i++){const th=i/90*Math.PI*2;const p=[ll[0]+km/(111.3*Math.cos(ll[1]*Math.PI/180))*Math.cos(th),ll[1]+km/111.3*Math.sin(th)];const [x,y]=pr(p);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();if(o.fill&&k>=1){ctx.globalAlpha=a*.12;ctx.fillStyle=col;ctx.fill();}ctx.restore();}
function zones(t,t0,lab){const Z=[[20.3,55.02,13],[20.95,55.0,12],[20.4,54.76,11],[21.0,54.78,11]];Z.forEach((z,i)=>{ringKm([z[0],z[1]],z[2],t,t0+i*.3,C.red,{fill:true,w:4});if(lab&&t>t0+i*.3+.4){const [x,y]=pr([z[0],z[1]]);txt('DANGER ZONE '+(i+1),x,y+8,{size:22,font:'Inter',weight:800,align:'center',ls:2,a:A(t,t0+i*.3+.4),color:'#ffd0c8'});}});}
const AIRW=[[[18.6,55.45],[22.9,54.35]],[[18.8,54.45],[23.0,55.35]],[[19.4,55.75],[21.9,54.2]],[[19.9,54.15],[21.6,55.75]],[[18.6,54.95],[23.1,54.95]],[[18.9,55.25],[22.8,54.6]],[[19.2,54.7],[22.9,55.1]],[[20.6,54.15],[20.9,55.8]]];
function airways(t,t0,mode,tc){AIRW.forEach((r,i)=>{const a=A(t,t0+i*.08,.4);if(a<=0)return;const [x1,y1]=pr(r[0]),[x2,y2]=pr(r[1]);const shut=mode&&tc!=null&&t>tc+i*.18;ctx.save();ctx.globalAlpha=a*.85;ctx.strokeStyle=shut?C.red:'#8fd8ff';ctx.lineWidth=shut?5:3;ctx.setLineDash(shut?[6,8]:[14,8]);ctx.lineDashOffset=-t*30;ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=10;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore();if(!shut){const u=((t*.18+i*.13)%1);const px=x1+(x2-x1)*u,py=y1+(y2-y1)*u;const im=IMG['flagx_mig31'];ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#fff';ctx.shadowColor='#8fd8ff';ctx.shadowBlur=12;ctx.beginPath();ctx.arc(px,py,6,0,7);ctx.fill();ctx.restore();}else{const mx=(x1+x2)/2,my=(y1+y2)/2;xmark(mx,my,A(t,tc+i*.18,.2),14,C.red);}});}
function shutZones(t,t0){[[[19.3,55.9],[22.0,55.9],[22.0,55.3],[19.3,55.3]],[[19.3,54.3],[22.9,54.3],[22.9,53.9],[19.3,53.9]]].forEach((P,i)=>{const a=A(t,t0+i*.4,.5);if(a<=0)return;ctx.save();ctx.beginPath();P.forEach((p,k)=>{const [x,y]=pr(p);k?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.closePath();ctx.globalAlpha=a*.22;ctx.fillStyle=C.red;ctx.fill();ctx.globalAlpha=a;ctx.strokeStyle=C.red;ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.stroke();ctx.restore();const c=P.reduce((m,p)=>[m[0]+p[0]/4,m[1]+p[1]/4],[0,0]);const [x,y]=pr(c);txt('AIRSPACE SHUT',x,y+10,{size:30,align:'center',ls:6,a,color:'#ffb3a8'});});}
const R_=(t,l,s)=>{let i=SH.indexOf(s);let p;do{p=SH[--i];}while(p&&p.f===R_);if(p&&p.f)p.f(t,l,Object.assign({},p,{t1:s.t1}));};
function route(pts,t,t0,dur,o={}){const a=A(t,t0,.2);if(a<=0)return;const P=pts.map(pr);let L=0;const seg=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);seg.push(d);L+=d;}const p=eo(Math.min(1,(t-t0)/dur))*L;const col=o.col||C.cyan;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=o.w||5;ctx.setLineDash(o.dash||[14,10]);ctx.lineDashOffset=-t*30;ctx.shadowColor=col;ctx.shadowBlur=14;ctx.beginPath();ctx.moveTo(...P[0]);let acc=0,hx=P[0][0],hy=P[0][1],ang=0;for(let i=1;i<P.length;i++){const d=seg[i-1];if(acc+d<=p){ctx.lineTo(...P[i]);acc+=d;hx=P[i][0];hy=P[i][1];ang=Math.atan2(P[i][1]-P[i-1][1],P[i][0]-P[i-1][0]);}else{const u=(p-acc)/d;hx=P[i-1][0]+(P[i][0]-P[i-1][0])*u;hy=P[i-1][1]+(P[i][1]-P[i-1][1])*u;ang=Math.atan2(P[i][1]-P[i-1][1],P[i][0]-P[i-1][0]);ctx.lineTo(hx,hy);break;}}ctx.stroke();ctx.restore();const im=o.png?IMG['flagw_'+o.png]:null;if(im&&p<L*.999){const w=o.L||110,h=w*im.height/im.width;ctx.save();ctx.globalAlpha=a;ctx.translate(hx,hy);if(Math.cos(ang)<0)ctx.scale(-1,1);ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=12;ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore();}}
const GAP=[[22.79,54.36],[22.95,54.22],[23.2,54.08],[23.5,53.94]];
function gapBand(t,t0,col='#ffd23f'){const a=A(t,t0,.5);if(a<=0)return;const k=eo(A(t,t0,1.0));ctx.save();ctx.globalAlpha=a*.55;ctx.strokeStyle=col;ctx.lineCap='round';ctx.lineJoin='round';const Z=pr([22.79,54.36]),Z2=pr([22.79+0.5,54.36]);ctx.lineWidth=Math.max(24,(Z2[0]-Z[0])*.9);ctx.shadowColor=col;ctx.shadowBlur=30;ctx.beginPath();const n=Math.max(2,Math.ceil(GAP.length*k));GAP.slice(0,n).forEach((p,i)=>{const [x,y]=pr(p);i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();ctx.restore();}
const HLR={img_mod1:[[645,60,1163,84],[32,88,663,112]],img_mod2:[[645,60,1163,84],[32,88,663,112]],img_sob:[[905,58,1105,82],[915,86,1166,110],[32,114,230,138]],img_zpat:[[200,356,1125,380]]};
function photoCard(key,x,y,w,t,t0,src){const a=A(t,t0,.35);if(a<=0)return;pimg(key,x,y,w,a,{shadow:true});const im=IMG[key];if(im&&HLR[key]){const k=w/im.width,h=w*im.height/im.width,ox=x-w/2,oy=y-h/2;HLR[key].forEach((r,i)=>{const p=eo(A(t,t0+.8+i*.35,.45));if(p<=0)return;ctx.save();ctx.globalAlpha=a*.45;ctx.globalCompositeOperation='multiply';ctx.fillStyle='#ffe600';ctx.fillRect(ox+r[0]*k,oy+r[1]*k,(r[2]-r[0])*k*p,(r[3]-r[1])*k);ctx.restore();});}if(im&&src){const h=w*im.height/im.width;txt(src,x,y-h/2-24,{size:22,font:'Inter',weight:800,align:'center',color:C.muted,a,ls:3});}}
function titleCard(t,t0,col=C.red){} // (unused)

function flyBy(key,t,t0,dur,y,L,o={}){const p=(t-t0)/dur;if(p<0||p>1)return;const im=IMG['flagw_'+key];if(!im)return;const h=L*im.height/im.width;const x=-L+(W+2*L)*eio(p);ctx.save();ctx.globalAlpha=Math.min(1,p*6,(1-p)*6);for(let k=4;k>=1;k--){ctx.globalAlpha*=.6;ctx.drawImage(im,x-k*L*.18,y-h/2+(o.dy||0)*p,L,h);}ctx.globalAlpha=Math.min(1,p*6,(1-p)*6);ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=20;ctx.drawImage(im,x,y-h/2+(o.dy||0)*p,L,h);ctx.restore();}
function unitPNG(key,ll,t,t0,L,o={}){const a=A(t,t0,.4);if(a<=0)return;const im=IMG['flagw_'+key];if(!im)return;const [x,y]=pr(ll);const h=L*im.height/im.width;const s=.85+.15*eo(A(t,t0,.5));ctx.save();ctx.globalAlpha=a;ctx.translate(x+(o.dx||0),y+(o.dy||0));ctx.scale(s,s);ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=16;ctx.drawImage(im,-L/2,-h,L,h);ctx.restore();}
const _hl0=hl;hl=function(id,...a){if(id==='643'&&Z>8.8)return;return _hl0(id,...a);};
function night(a=.45){ctx.save();ctx.fillStyle=`rgba(5,10,30,${a})`;ctx.fillRect(0,0,W,H);ctx.restore();}
function bline(pts,t,t0,col=C.red,o={}){const a=A(t,t0,.3);if(a<=0)return;const k=eo(A(t,t0,o.dur||1.3));const P=pts.map(pr);let L=0;const sg=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);sg.push(d);L+=d;}let rem=L*k;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=o.w||8;ctx.lineJoin='round';ctx.lineCap='round';ctx.shadowColor=col;ctx.shadowBlur=22;if(o.dash){ctx.setLineDash(o.dash);ctx.lineDashOffset=-t*25;}ctx.beginPath();ctx.moveTo(...P[0]);for(let i=1;i<P.length;i++){if(rem<=0)break;const f=Math.min(1,rem/sg[i-1]);ctx.lineTo(P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f);rem-=sg[i-1];}ctx.stroke();ctx.restore();}
function xmark(ll,t,t0,s=26,col=C.red){const a=A(t,t0,.25);if(a<=0)return;const [x,y]=pr(ll);const k=eo(A(t,t0,.4));ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=8;ctx.lineCap='round';ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=10;ctx.beginPath();ctx.moveTo(x-s*k,y-s*k);ctx.lineTo(x+s*k,y+s*k);ctx.moveTo(x+s*k,y-s*k);ctx.lineTo(x-s*k,y+s*k);ctx.stroke();ctx.restore();}
function pingsIn(box,n,t,t0,col=C.red,R=26,step=.08){for(let i=0;i<n;i++){const p=[box[0]+((i*37)%100)/100*(box[2]-box[0]),box[1]+((i*61)%100)/100*(box[3]-box[1])];ping(p,t,t0+i*step,col,R);}}
function radar(ll,R,t,t0,o={}){const a=A(t,t0,.4);if(a<=0)return;const [x,y]=pr(ll);const col=o.col||'#7dffb0';ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=2;for(let k=1;k<=3;k++){ctx.globalAlpha=a*.35;ctx.beginPath();ctx.arc(x,y,R*k/3,0,7);ctx.stroke();}ctx.globalAlpha=a*.25;ctx.beginPath();ctx.moveTo(x-R,y);ctx.lineTo(x+R,y);ctx.moveTo(x,y-R);ctx.lineTo(x,y+R);ctx.stroke();const ang=(t-t0)*2.2;const g=ctx.createConicGradient?ctx.createConicGradient(ang-.9,x,y):null;if(g){g.addColorStop(0,'rgba(125,255,176,0)');g.addColorStop(.14,'rgba(125,255,176,.38)');g.addColorStop(.145,'rgba(125,255,176,0)');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();}ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(ang)*R,y+Math.sin(ang)*R);ctx.stroke();const N=o.n||14;for(let i=0;i<N;i++){const th=(i*2.39996)%6.283,rr=R*(.35+.6*((i*37)%100)/100);const bx=x+Math.cos(th)*rr,by=y+Math.sin(th)*rr;const since=((ang-th)%6.283+6.283)%6.283;const k=Math.max(0,1-since/3);if(t<t0+.5+i*.12)continue;ctx.globalAlpha=a*(.25+.75*k);ctx.fillStyle=o.hit&&i%3==0?'#ff5a3c':col;ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=12;ctx.beginPath();ctx.arc(bx,by,5+4*k,0,7);ctx.fill();}ctx.restore();}
// ======================= NB13: Russian attack on Kyiv hits British ambassador's home — UK summons Moscow's envoy =======================
Object.assign(V,{
 hquk:['foot/nb13/hq_uk.mp4','British flag at NATO Headquarters, Brussels (archive, illustrative) · NATO / DVIDS (public domain)'],
 hqa:['foot/nb13/hq_a.mp4','NATO Headquarters, Brussels (archive) · NATO / DVIDS (public domain)'],
 hqb:['foot/nb13/hq_b.mp4','NATO Headquarters, Brussels (archive) · NATO / DVIDS (public domain)'],
 hqf:['foot/nb13/hq_flag.mp4','NATO flag, NATO Headquarters, Brussels (archive) · NATO / DVIDS (public domain)'],
 pata:['foot/nb13/pat_a.mp4','Patriot air defence launch, training (archive, illustrative) · U.S. Army (public domain)'],
 patb:['foot/nb13/pat_b.mp4','Patriot air defence launch, training (archive, illustrative) · U.S. Army (public domain)'],
 patc:['foot/nb13/pat_c.mp4','Patriot air defence launch, training (archive, illustrative) · U.S. Army (public domain)'],
 patv:['foot/nb13/patconv.mp4','U.S. Patriot battery convoy to Poland, 2018 (archive) · U.S. Army (public domain)'],
 bapa:['foot/nb13/bap_a.mp4','NATO jets on a Baltic intercept mission (archive, illustrative) · NATO / DVIDS (public domain)'],
 bapb:['foot/nb13/bap_b.mp4','NATO jets over the Baltic Sea (archive, illustrative) · NATO / DVIDS (public domain)'],
 bapp:['foot/nb13/bap_pod.mp4','NATO targeting-pod view of a Russian aircraft over the Baltic (archive, illustrative) · NATO / DVIDS (public domain)'],
 plfa:['foot/nb13/plf_a.mp4','Polish Air Force F-16s with NATO jets over Poland (archive) · U.S. Air Force (public domain)'],
 plfb:['foot/nb13/plf_b.mp4','Polish Air Force F-16s over Poland (archive) · U.S. Air Force (public domain)'],
 shel:['foot/nb13/shel.mp4','F-16 on alert in a NATO hardened shelter (archive, illustrative) · NATO / DVIDS (public domain)'],
 kyc1:['foot/nb13/kyc1.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 ky01:['foot/nb13/kyp01.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 ky02:['foot/nb13/kyp02.mp4','Kyiv after the Russian attack, 1 Dec 2026 · National Police of Ukraine'],
 ky03:['foot/nb13/kyp03.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 ky04:['foot/nb13/kyp04.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 ky05:['foot/nb13/kyp05.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 ky06:['foot/nb13/kyp06.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 ky07:['foot/nb13/kyp07.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 ky08:['foot/nb13/kyp08.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 ky09:['foot/nb13/kyp09.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 ky10:['foot/nb13/kyp10.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 ky11:['foot/nb13/kyp11.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 ky12:['foot/nb13/kyp12.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 ky13:['foot/nb13/kyp13.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 rut:['foot/nb13/rutte.mp4','NATO Secretary General Mark Rutte, Brussels, 2 Dec 2026 · NATO'],
 rzea:['foot/nb13/rze_a.mp4','Night operations at Rzeszow-Jasionka Airport, Poland, 2022 (archive) · U.S. Air Force (public domain)'],
 rzeb:['foot/nb13/rze_b.mp4','Rzeszow-Jasionka Airport, Poland, 2022 (archive) · U.S. Air Force (public domain)'],
 kyusa:['foot/nb13/kyus_a.mp4','U.S. delegation meets President Zelensky in Kyiv, 2024 (archive, illustrative) · U.S. DoD (public domain)'],
 kyusb:['foot/nb13/kyus_b.mp4','U.S. delegation meets President Zelensky in Kyiv, 2024 (archive, illustrative) · U.S. DoD (public domain)'],
 miga:['foot/nb13/mig_a.mp4','Polish Air Force MiG-29 with NATO jets over Poland (archive) · NATO / DVIDS (public domain)'],
 migb:['foot/nb13/mig_b.mp4','Polish Air Force MiG-29s and NATO F-35s over Poland (archive) · NATO / DVIDS (public domain)'],
 migt:['foot/nb13/mig_t.mp4','Polish Air Force MiG-29 (archive) · NATO / DVIDS (public domain)'],
 rusac:['foot/nb13/rusac.mp4','Russian military aircraft intercepted by a U.S. jet (archive, illustrative) · NORAD / U.S. DoD (public domain)'],
 plpt:['foot/nb13/plp_t.mp4','NATO Typhoon in Poland (archive) · NATO / DVIDS (public domain)'],
 esj:['foot/nb13/es_j.mp4','NATO F-16s, Eastern Sentry (archive) · NATO / DVIDS (public domain)'],
 kyca:['foot/nb13/kyc_a.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 kycb:['foot/nb13/kyc_b.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 kycc:['foot/nb13/kyc_c.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 kycd:['foot/nb13/kyc_d.mp4','Kyiv after the Russian attack, 1 Dec 2026 · State Emergency Service of Ukraine'],
 crc:['foot/nb13/crc.mp4','Sir Neil Crompton, UK Ambassador to Ukraine · UK Government'],
 hqpl:['foot/nb13/hq_pl.mp4','Allied flags at NATO Headquarters, Brussels (archive) · NATO / DVIDS (public domain)'],
 hqlt:['foot/nb13/hq_lt.mp4','Allied flags at NATO Headquarters, Brussels (archive) · NATO / DVIDS (public domain)'],
 hqee:['foot/nb13/hq_ee.mp4','Allied flags at NATO Headquarters, Brussels (archive) · NATO / DVIDS (public domain)'],
 hqw:['foot/nb13/hq_wide.mp4','Allied flags at NATO Headquarters, Brussels (archive) · NATO / DVIDS (public domain)'],
 hqro:['foot/nb13/hq_ro.mp4','Allied flags at NATO Headquarters, Brussels (archive) · NATO / DVIDS (public domain)'],
 hqlv:['foot/nb13/hq_lv.mp4','Allied flags at NATO Headquarters, Brussels (archive) · NATO / DVIDS (public domain)'],
 brg:['foot/nb13/bridge.mp4','Park Bridge over the Dnipro, Kyiv (archive) · Vadiko / Wikimedia Commons, CC BY-SA 4.0'],
 aug25:['foot/nb13/aug25.mp4','Russian strike on Kyiv, 28 Aug 2025 (archive) · surveillance camera, public domain (Wikimedia Commons)'],
 nov20a:['foot/nb13/nov20a.mp4','Kyiv after a Russian attack, 20 Nov 2026 (archive) · State Emergency Service of Ukraine, CC BY 4.0'],
 nov20b:['foot/nb13/nov20b.mp4','Kyiv after a Russian attack, 20 Nov 2026 (archive) · State Emergency Service of Ukraine, CC BY 4.0'],
 tko:['foot/nb13/tko.mp4','NATO fighter jets on air policing duty (archive, illustrative) · NATO / DVIDS (public domain)']});
Object.assign(PL,{kyiv:[30.52,50.45],res:[30.515,50.452],obolon:[30.50,50.515],cherk:[32.06,49.44],cdam:[32.13,49.47],london:[-0.127,51.507],rusemb:[-0.191,51.509],
 lublin:[22.71,51.24],rzeszow:[22.02,50.11],ustka:[16.86,54.58],il20:[16.9,55.03],kalin:[20.51,54.71],brussels:[4.42,50.88],
 moscow:[37.62,55.75],vnuk:[37.29,55.60],dom:[37.91,55.41],sher:[37.41,55.97],kaluga:[36.26,54.51],penza:[45.02,53.12],samara:[50.16,53.50],saratov:[46.17,51.71],
 bryansk:[33.3,52.6],azov:[39.42,47.11],morozov:[31.03,59.95],tver:[34.1,57.65],wash:[-77.04,38.9],caspian:[48.5,46.0],engels:[46.2,51.48],kursk:[36.2,51.7],
 bord7:[23.95,50.75],warsaw:[21.01,52.23],vilnius:[25.28,54.69],riga:[24.1,56.95],tallinn:[24.75,59.44],buch:[26.1,44.43]});
Object.assign(HLR,{img_burn:[[60,191,1104,228],[62,367,367,404],[62,455,1097,492]],img_mil:[[60,279,974,316],[63,323,1128,360],[61,366,818,404]],img_rusemb:[[62,191,1094,228],[63,367,1025,404]],img_mod852:[[62,663,1132,700]],img_sob:[[63,443,1125,477],[63,531,1064,568]],img_pldm:[[62,663,1061,697],[63,751,1104,788],[62,795,1137,832]],img_dorsz:[[62,461,1059,498],[60,593,1116,630]]});
Object.assign(FLAGOF,{'826':'flag_gb','804':'flag_ua','643':'flag_ru','616':'flag_pl','440':'flag_lt','428':'flag_lv','233':'flag_ee'});
const _pc0=photoCard;photoCard=function(key,x,y,w,t,t0,src){return _pc0(key,x,y,w*(1+0.04*Math.max(0,Math.min(1,(t-t0)/7))),t,t0,src);};
const BRG=[[30.535,50.488],[30.545,50.468],[30.556,50.452],[30.566,50.441],[30.572,50.428],[30.588,50.412],[30.598,50.395]];
const EAST=['616','440','428','233','642'];
function q2(str,src,t,s,col=C.white,size=74,y=H/2-30){kin(str,W/2,y,t,s.t0+.15,s.t1+.3,size,col,{ls:2});txt(src,W/2,y+62,{size:26,align:'center',a:A(t,s.t0+.6),color:C.amber,ls:3});}
function bridges(t,t0,col=C.red){BRG.forEach((p,i)=>xmark(p,t,t0+i*.18,22,col));}
function resPin(t,t0){pin(PL.res,t,t0,C.cyan,80);site(PL.res,'UK AMBASSADOR’S RESIDENCE','Kyiv · hit by fragments',t,t0+.3,{dx:-330,dy:-150,col:C.cyan,size:30});}
function kyivDr(t,t0,n=6){drones([33.6,51.6],PL.kyiv,t,t0,n,{L:90,dur:2.4,gap:.3});}
// ---------------- HOOK ----------------
B('Russia\'s attack on Kyiv hit','kyca',0,(t,l,s)=>{dim(.3);kin('RUSSIAN ATTACK HITS UK AMBASSADOR’S HOME',W/2,H/2,t,s.t0+.15,s.t1,86,C.white,{ls:3});},{shk:[[.3,.2]]});
B('Now the UK has summoned','hquk',0,(t,l,s)=>{dim(.25);kin('UK SUMMONS MOSCOW’S ENVOY',W/2,H/2,t,s.t0+.15,s.t1+.3,96,C.cyan,{ls:3});});
B('It happened on Tuesday morning,','ky13',0,(t,l,s)=>{dim(.15);clockT('06:00',W-300,180,t,s.t0+.3,C.amber);});
S('As Russian drones and missiles',[30.6,50.47,8.4,8.9],(t,l,s)=>{night(.45);drones([31.4,50.9],PL.kyiv,t,s.t0,4,{L:80,dur:2,gap:.4});ping(PL.kyiv,t,s.t0+2.1,C.red,80);APX('Illustrative');});
S('fragments struck the residence of',[30.52,50.45,9.6,10.1],(t,l,s)=>{night(.3);resPin(t,s.t0);APX('Location approximate');});
B('Sir Neil Crompton, Britain\'s ambassador','crc',0,(t,l,s)=>{dim(.15);const t1=at('The damage was minor.');if(t<t1)lowerThird('SIR NEIL CROMPTON','UK Ambassador to Ukraine',t,s.t0+.1,t1-.1);else chip('DAMAGE MINOR · ALL STAFF SAFE',0,0,t,t1,C.cyan);});

S('But a Russian attack had',[14,52,4.4,4.6],(t,l,s)=>{hl('826',t,s.t0,C.cyan,'',{fa:.3});hl('643',t,s.t0,C.red,'',{fa:.14});pin(PL.kyiv,t,s.t0+.3,C.red,70);strike(PL.london,PL.kyiv,t,s.t0+.6,1.2,{col:C.cyan,noHit:true,bend:.12,dash:[10,8]});tag('NATO COUNTRY’S AMBASSADOR',t,s.t0+.9,C.cyan);});
B('And the morning was only','kycb',0,(t,l,s)=>{dim(.15);});
B('Within hours, every bridge across','brg',3,(t,l,s)=>{dim(.2);kin('EVERY BRIDGE CLOSED',W/2,H/2-30,t,s.t0+.2,s.t1+.3,110,C.white,{ls:4});});
B('Ukraine\'s air force warned that','pata',0,(t,l,s)=>{dim(.15);chip('BALLISTIC MISSILES INBOUND',0,0,t,s.t0+.5,C.red);});
B('Across the border in Poland,','migt',0,(t,l,s)=>{dim(.15);const t1=at('two airports stopped all flights');if(t>t1)chip('POLAND: JETS UP · 2 AIRPORTS SHUT',0,0,t,t1,C.amber);});
// ---------------- THE DAY ----------------
B('Here is how that day','ky04',0,(t,l,s)=>{dim(.3);kin('DECEMBER 1',W/2,H/2-40,t,s.t0+.3,s.t1+.3,150,C.white,{ls:10});},{sx:[[0,'whoosh_long',-20]]});
S('Just after ten in the',[38,49.5,4.6,4.9],(t,l,s)=>{hl('804',t,s.t0-1,C.cyan,'',{fa:.15});hl('643',t,s.t0-1,C.red,'',{fa:.12});[0,1,2].forEach(i=>strike([PL.engels[0]+i*.6,PL.engels[1]-i*.4],PL.kyiv,t,s.t0+.3+i*.4,3.4,{png:'khside',L:110,bend:.1,noHit:true}));clockT('10:00',W-300,180,t,s.t0+.2,C.amber);APX('Illustrative routes');});
B('Attacks in daylight are rare.','kyca',3,(t,l,s)=>{dim(.25);kin('IN DAYLIGHT',W/2,H/2-30,t,s.t0+.1,s.t1+.3,150,C.amber,{ls:8});});
B('Russia usually strikes Kyiv in','nov20b',1,(t,l,s)=>{dim(.15);chip('USUALLY: AT NIGHT',0,0,t,s.t0+.4,C.cyan);});
B('This time, the sirens sounded','ky08',2,(t,l,s)=>{dim(.25);siren(W/2,200,A(t,s.t0,.3),t);chip('SIRENS ON A WORK AND SCHOOL DAY',0,0,t,s.t0+.3,C.red);});
S('Police closed every bridge in',[30.565,50.445,10.0,10.4],(t,l,s)=>{BRG.forEach((p,i)=>ping(p,t,s.t0+i*.15,C.amber,40));bridges(t,s.t0+.9);APX('Bridge positions approximate');});
S('Mayor Vitali Klitschko said the',[30.565,50.445,10.4,10.5],(t,l,s)=>{bg(.82);PP(t,s,W/2,H/2-110,150,'ph_klitschko','flag_ua','VITALI KLITSCHKO','MAYOR OF KYIV',s.t0+.1,C.cyan);const t1=at('the bridges themselves could be');if(t>t1)chip('“THE BRIDGES ARE THE TARGETS”',0,0,t,t1,C.amber);});
S('Then, at around ten past',[34,51,5.2,5.4],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.12});clockT('11:10',W-300,180,t,s.t0+.1,C.red);[0,1,2,3].forEach(i=>bmAttack([PL.kursk[0]+i*.3,PL.kursk[1]-i*.2],[PL.kyiv[0]+i*.05,PL.kyiv[1]],t,s.t0+.5+i*.35,{dur:2.4}));APX('Illustrative trajectories');});
S('According to Ukraine\'s air force,',[31,49,5.0,5.2],(t,l,s)=>{bg(.85);photoCard('img_uaaf',W/2-330,H/2-20,560,t,s.t0+.1,'UKRAINE’S AIR FORCE · 1 DEC');const a=at('four ballistic missiles'),b=at('thirty-six cruise missiles'),c=at('nearly one hundred drones');[['4 BALLISTIC MISSILES',C.red,a],['36 CRUISE MISSILES',C.amber,b],['~100 DRONES',C.amber,c]].forEach(([x,col,tt],i)=>{if(t>tt)txt(x,W/2+120,H/2-90+i*90,{size:52,a:A(t,tt,.3),color:col,ls:3});});});

B('Air defences brought down twenty-three','patb',3,(t,l,s)=>{dim(.25);counter(23,W/2,H/2-40,t,s.t0+.2,s.t0+1.4,{size:180,color:C.cyan,suf:' / 36'});txt('CRUISE MISSILES SHOT DOWN',W/2,H/2+60,{size:40,align:'center',ls:6,a:A(t,s.t0+.5),color:C.white});});
S('Not one of the four',[32.5,50.9,6.2,6.4],(t,l,s)=>{[0,1,2,3].forEach(i=>bmAttack([PL.kursk[0]+i*.3,PL.kursk[1]-i*.2],[PL.kyiv[0]+i*.04,PL.kyiv[1]-i*.02],t,s.t0+i*.3,{dur:2.2}));kin('0 OF 4 INTERCEPTED',W/2,220,t,s.t0+.8,s.t1+.3,96,C.red,{ls:3});APX('Illustrative');});
B('At least five people were','kyc1',0,(t,l,s)=>{dim(.45);counter(5,W/2-260,H/2-30,t,s.t0+.2,s.t0+.9,{size:160,color:C.red});txt('KILLED IN KYIV',W/2-260,H/2+50,{size:34,align:'center',a:A(t,s.t0+.4),ls:4});counter(60,W/2+260,H/2-30,t,s.t0+.6,s.t0+1.6,{size:160,color:C.amber,suf:'+'});txt('INJURED',W/2+260,H/2+50,{size:34,align:'center',a:A(t,s.t0+.8),ls:4});});
B('In the northern district of','kycd',0,(t,l,s)=>{dim(.15);chip('OBOLON, NORTHERN KYIV · 4 KILLED',0,0,t,s.t0+.3,C.red);});
B('A residential building was hit.','ky01',0,(t,l,s)=>{dim(.15);chip('RESIDENTIAL BUILDING HIT',0,0,t,s.t0+.3,C.red);});
B('So were a hospital and','ky09',0,(t,l,s)=>{dim(.15);chip('HOSPITAL · KINDERGARTEN',0,0,t,s.t0+.3,C.red);});
B('At a university, a woman','ky05',0,(t,l,s)=>{dim(.15);chip('UNIVERSITY: LAB WORKER KILLED',0,0,t,s.t0+.3,C.red);});
B('One Kyiv resident described it','ky02',0,(t,l,s)=>{dim(.55);q2('“YOU DON’T HEAR IT COMING…”','Kyiv resident',t,s);const t1=at('you only hear the result');if(t>t1)kin('“…YOU ONLY HEAR THE RESULT”',W/2,H/2+120,t,t1,s.t1+.3,60,C.amber,{ls:2});});
B('Power, heating and water were','ky13',0,(t,l,s)=>{dim(.25);kin('POWER · HEAT · WATER CUT',W/2,220,t,s.t0+.2,s.t1+.3,78,C.white,{ls:3});});
S('Across Ukraine, strikes on the',[32,48.8,5.0,5.2],(t,l,s)=>{hl('804',t,s.t0,C.cyan,'',{fa:.15});[[35.0,48.45],[35.2,47.8],[32.3,48.5],[30.7,46.5],[34.8,50.9],[36.2,50.0],[32.06,49.44],[31.3,51.5],[30.52,50.45]].forEach((p,i)=>ping(p,t,s.t0+.3+i*.15,C.amber,40));counter(9,W/2,200,t,s.t0+.3,s.t0+1.5,{size:120,color:C.amber});txt('REGIONS WITH OUTAGES',W/2,270,{size:34,align:'center',a:A(t,s.t0+.6),ls:5});APX('Regions approximate');});
S('In the city of Cherkasy,',[32.1,49.46,8.4,8.8],(t,l,s)=>{pin(PL.cherk,t,s.t0,C.amber,70);site(PL.cherk,'CHERKASY','Central Ukraine',t,s.t0+.3,{dx:-280,dy:-140,col:C.amber,size:28});xmark(PL.cdam,t,at('a bridge near a dam')+.2,30,C.red);});
B('And all of it came','ky12',3,(t,l,s)=>{dim(.25);clockT('06:00',W-300,180,t,s.t0+.3,C.amber);chip('FIRST WAVE: UK AMBASSADOR’S HOME',0,0,t,s.t0+.5,C.cyan);});
// ---------------- LONDON ----------------
S('In London, the reaction came',[-0.13,51.505,11.0,11.4],(t,l,s)=>{pin(PL.london,t,s.t0+.2,C.cyan,80);site(PL.london,'DOWNING STREET','London',t,s.t0+.4,{dx:-260,dy:-140,col:C.cyan,size:30});},{sx:[[0,'whoosh_long',-20]]});
S('Prime Minister Andy Burnham called',[-0.13,51.505,11.4,11.5],(t,l,s)=>{bg(.82);PP(t,s,W/2,H/2-110,150,'ph_burnham','flag_gb','ANDY BURNHAM','UK PRIME MINISTER',s.t0+.1,C.cyan);const t1=at('a reckless Russian attack');if(t>t1)chip('“RECKLESS RUSSIAN ATTACK”',0,0,t,t1,C.amber);});
S('He said the damage was',[-0.13,51.505,11.5,11.6],(t,l,s)=>{bg(.85);photoCard('img_burn',W/2,H/2-60,1100,t,s.t0+.1,'UK PRIME MINISTER · STATEMENT · 1 DEC');const t1=at('complete disregard for peace');if(t>t1)chip('“COMPLETE DISREGARD FOR PEACE”',0,0,t,t1,C.amber);});
B('British diplomats in Ukraine, he','hqf',2,(t,l,s)=>{dim(.45);q2('“WILL NOT BE COWED”','UK Prime Minister Andy Burnham',t,s);});
S('Foreign Secretary Ed Miliband went',[-0.13,51.505,11.6,11.7],(t,l,s)=>{bg(.82);PP(t,s,W/2,H/2-110,150,'ph_miliband','flag_gb','ED MILIBAND','UK FOREIGN SECRETARY',s.t0+.1,C.cyan);const t1=at('Russia cannot evade responsibility');if(t>t1)chip('“RUSSIA CANNOT EVADE RESPONSIBILITY”',0,0,t,t1,C.amber);});
S('He said Russia cannot evade',[-0.13,51.505,11.7,11.8],R_);
S('Then he summoned Russia\'s top',[-0.16,51.507,11.3,11.6],(t,l,s)=>{pin(PL.rusemb,t,s.t0,C.red,70);site(PL.rusemb,'RUSSIAN EMBASSY','London',t,s.t0+.2,{dx:-260,dy:-140,col:C.red,size:28});pin(PL.london,t,s.t0+.5,C.cyan,70);site(PL.london,'FOREIGN OFFICE','London',t,s.t0+.7,{dx:60,dy:120,col:C.cyan,size:28});strike(PL.rusemb,PL.london,t,s.t0+1,1.2,{col:C.amber,noHit:true,bend:.2,dash:[10,8]});if(t>s.t0+2.2){bg(.85*A(t,s.t0+2.2,.3));photoCard('img_mil',W/2,H/2-40,1150,t,s.t0+2.3,'ED MILIBAND · TEXT OF X POST · 1 DEC');}});
B('Downing Street added that Moscow','ky04',2,(t,l,s)=>{dim(.55);q2('“END THIS WAR IN A STROKE”','Downing Street spokesperson',t,s);});
B('Now, there is an important','ky11',0,(t,l,s)=>{dim(.35);kin('AN IMPORTANT DETAIL',W/2,H/2-30,t,s.t0+.1,s.t1+.3,100,C.white,{ls:4});});
S('British officials do not believe',[30.515,50.452,10.0,10.3],(t,l,s)=>{resPin(t,s.t0-1);chip('UK: NOT THE TARGET ITSELF',0,0,t,s.t0+.3,C.cyan);APX('Location approximate');});
B('Their view is that it','ky10',3,(t,l,s)=>{dim(.2);chip('CAUGHT BY FRAGMENTS',0,0,t,s.t0+.3,C.amber);});
S('Moscow\'s answer was a flat',[37.62,55.75,6.4,6.8],(t,l,s)=>{hl('643',t,s.t0,C.red,'',{fa:.18});pin(PL.moscow,t,s.t0+.2,C.red,80);kin('FLAT DENIAL',W/2,230,t,s.t0+.3,s.t1+.3,110,C.red,{ls:6});},{sx:[[0,'whoosh_long',-20]]});
S('The Russian embassy rejected the',[-0.19,51.509,11.0,11.2],(t,l,s)=>{bg(.85);photoCard('img_rusemb',W/2,H/2-60,1100,t,s.t0+.1,'RUSSIAN EMBASSY IN LONDON · 1 DEC');});
B('It said Russian strikes are','kycc',0,(t,l,s)=>{dim(.55);q2('“ONLY MILITARY INFRASTRUCTURE”','Russian Embassy, London',t,s,C.white,70);});
B('and that damage in Ukrainian','ky06',3,(t,l,s)=>{dim(.25);chip('BLAMES UKRAINE’S AIR DEFENCES',0,0,t,s.t0+.2,C.red);});

B('Russia\'s defence ministry says its','kyc1',10,(t,l,s)=>{dim(.25);chip('RUSSIA: “WE DON’T ATTACK CIVILIAN TARGETS”',0,0,t,s.t0+.2,C.red);});
S('So the two sides tell',[18,52,4.2,4.4],(t,l,s)=>{hl('826',t,s.t0,C.cyan,'',{fa:.3});hl('643',t,s.t0,C.red,'',{fa:.2});chip('TWO VERY DIFFERENT STORIES',0,0,t,s.t0+.3,C.white);});
B('A building that belongs to','hquk',5,(t,l,s)=>{dim(.25);const t1=at('a nuclear-armed member of NATO');if(t>t1)chip('NUCLEAR-ARMED NATO MEMBER',0,0,t,t1,C.cyan);});
// ---------------- POLAND ----------------
B('And Britain was not the','miga',0,(t,l,s)=>{dim(.2);},{sx:[[0,'whoosh_long',-20]]});
B('As the missiles flew toward','plfa',0,(t,l,s)=>{dim(.15);const t1=at('scrambled fighter jets');if(t>t1)chip('POLAND SCRAMBLES JETS',0,0,t,t1,C.cyan);});
B('and put its ground-based air','patv',2,(t,l,s)=>{dim(.15);chip('AIR DEFENCES ON ALERT',0,0,t,s.t0+.3,C.cyan);});
B('Flights at the airports in','rzea',0,(t,l,s)=>{dim(.15);chip('LUBLIN & RZESZOW AIRPORTS: FLIGHTS HALTED',0,0,t,s.t0+.3,C.amber);});
S('to keep the skies clear',[22.4,50.75,7.4,7.7],(t,l,s)=>{hl('616',t,s.t0-1,C.cyan,'',{fa:.2});[[PL.lublin,'LUBLIN'],[PL.rzeszow,'RZESZOW']].forEach(([p,n],i)=>{pin(p,t,s.t0+i*.4,C.amber,70);site(p,n,'Airport',t,s.t0+.2+i*.4,{dx:-300,dy:-120+i*230,col:C.amber,size:28});});});
S('Poland called the measures preventive.',[22.4,50.75,7.7,7.8],(t,l,s)=>{bg(.85);photoCard('img_dorsz',W/2,H/2-40,820,t,s.t0+.1,'POLISH OPERATIONAL COMMAND · TEXT OF X POST · 1 DEC');const t1=at('No violation of Polish airspace');if(t>t1)chip('NO AIRSPACE VIOLATION REPORTED',0,0,t,t1,C.cyan,true);});
B('But Poland has good reason','esj',0,(t,l,s)=>{dim(.15);});
S('Just eleven days earlier, on',[21.5,51.8,6.0,6.3],(t,l,s)=>{hl('616',t,s.t0-1,C.cyan,'',{fa:.25});kin('NOV 20',W/2,200,t,s.t0+.1,s.t1+.3,110,C.white,{ls:6});const t1=at('three Russian cruise missiles crashed');if(t>t1)chip('3 RUSSIAN CRUISE MISSILES CRASHED IN POLAND',0,0,t,t1,C.red);});
S('And the day before Kyiv',[24.0,50.8,8.0,8.4],(t,l,s)=>{hl('616',t,s.t0-1,C.cyan,'',{fa:.18});ping(PL.bord7,t,s.t0+.3,C.red,60);ruler(PL.bord7,[23.86,50.75],'~7 KM',t,s.t0+.8,C.amber);chip('DRONE STRIKE ~7 KM FROM POLAND',0,0,t,s.t0+1,C.red);APX('Position illustrative');});
B('The same day, there was','bapb',0,(t,l,s)=>{dim(.15);});
B('Over the Baltic Sea, Polish','bapa',0,(t,l,s)=>{dim(.15);const t1=at('a Russian Ilyushin twenty spy');if(t>t1)chip('RUSSIAN IL-20 SPY PLANE INTERCEPTED',0,0,t,t1,C.amber);});
S('about fifty kilometres north of',[16.9,54.8,7.6,7.9],(t,l,s)=>{pin(PL.ustka,t,s.t0-1,C.cyan,60);ruler(PL.ustka,PL.il20,'50 KM',t,s.t0+.2,C.amber);ping(PL.il20,t,s.t0+.8,C.red,60);APX('Position approximate');});
S('Poland\'s defence minister said the',[16.9,54.8,7.9,8.0],(t,l,s)=>{bg(.82);PP(t,s,W/2,H/2-110,150,'ph_kosiniak','flag_pl','WLADYSLAW KOSINIAK-KAMYSZ','POLAND’S DEFENCE MINISTER',s.t0+.1,C.cyan);});
S('was flying without its transponder',[16.9,54.8,8.0,8.1],(t,l,s)=>{bg(.85);photoCard('img_pldm',W/2,H/2-40,800,t,s.t0+.1,'POLAND’S DEFENCE MINISTER · TEXT OF X POST · 1 DEC');});
B('He called it a potential','rusac',0,(t,l,s)=>{dim(.15);chip('“THREAT TO CIVILIAN AIRLINERS”',0,0,t,s.t0+.3,C.amber);});
S('After the Polish pilots moved',[18.5,55,6.8,7.0],(t,l,s)=>{route([PL.il20,[18.0,55.1],[19.6,54.95],PL.kalin],t,s.t0+.2,3.2,{col:C.red,dash:[10,8]});pin(PL.kalin,t,s.t0+2.6,C.red,60);const t1=at('Poland says its airspace was');if(t>t1)chip('AIRSPACE NOT VIOLATED',0,0,t,t1,C.cyan,true);APX('Illustrative track');});

S('So in a single day,',[22,52.5,4.9,5.1],(t,l,s)=>{hl('616',t,s.t0,C.cyan,'',{fa:.22});hl('826',t,s.t0,C.cyan,'',{fa:.22});const a=at('a British diplomatic home'),b=at('Polish jets in the air'),c=at('and a Russian spy plane');ping(PL.kyiv,t,a,C.red,60);ping(PL.lublin,t,b,C.cyan,60);ping(PL.il20,t,c,C.amber,60);});
B('Polish jets in the air','migb',0,(t,l,s)=>{dim(.2);chip('POLISH JETS IN THE AIR',0,0,t,s.t0+.2,C.cyan);});
B('and a Russian spy plane','bapb',0,(t,l,s)=>{dim(.2);chip('RUSSIAN SPY PLANE ESCORTED AWAY',0,0,t,s.t0+.2,C.amber);});
B('If you want to know','shel',2,(t,l,s)=>{dim(.3);chip('SUBSCRIBE · NORTHBOUND',0,0,t,s.t0+.6,C.amber);});
B('We follow every move between','shel',14,(t,l,s)=>{dim(.25);});
// ---------------- NOT THE FIRST TIME ----------------
B('This is not the first','ky07',3,(t,l,s)=>{dim(.35);kin('NOT THE FIRST TIME',W/2,H/2-30,t,s.t0+.2,s.t1+.3,110,C.white,{ls:5});},{sx:[[0,'whoosh_long',-20]]});
B('In August last year, a','aug25',0,(t,l,s)=>{dim(.15);const t1=at('the British Council office in'),t2=at('and the European Union\'s mission');if(t>t2)chip('EU MISSION DAMAGED',0,0,t,t2,C.red);else if(t>t1)chip('BRITISH COUNCIL DAMAGED',0,0,t,t1,C.red);});
S('Britain summoned Russia\'s ambassador then',[-0.13,51.505,10.6,10.9],(t,l,s)=>{pin(PL.london,t,s.t0,C.cyan,70);chip('2025: UK SUMMONED RUSSIA’S AMBASSADOR',0,0,t,s.t0+.3,C.cyan);});
S('Now it has happened again,',[30.515,50.452,10.6,10.9],(t,l,s)=>{resPin(t,s.t0);chip('2026: THE AMBASSADOR’S HOME',0,0,t,s.t0+.5,C.red);APX('Location approximate');});
S('There is another detail Ukraine',[30.52,50.45,8,8.1],(t,l,s)=>{bg(.82);PP(t,s,W/2,H/2-110,150,'ph_zel','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',s.t0+.1,C.cyan);});
B('President Volodymyr Zelensky says Russia','kyusa',0,(t,l,s)=>{dim(.15);const t1=at('before launching the attack');if(t>t1)chip('“RUSSIA WAITED FOR THE U.S. TEAM TO LEAVE”',0,0,t,t1,C.amber);});
B('That is his claim, and','kyusb',0,(t,l,s)=>{dim(.25);chip('ZELENSKY’S CLAIM · NO RUSSIAN RESPONSE',0,0,t,s.t0+.1,C.amber);});
B('But he used it to','patc',0,(t,l,s)=>{dim(.2);const t1=at('defence against ballistic missiles');if(t>t1)chip('UKRAINE ASKS: BALLISTIC MISSILE DEFENCE',0,0,t,t1,C.cyan);});
B('Ukraine needs more air defence,','pata',0,(t,l,s)=>{dim(.2);chip('UKRAINE ASKS: BALLISTIC MISSILE DEFENCE',0,0,t,at('defence against ballistic missiles'),C.cyan);});
S('Zelensky also made a promise.',[30.52,50.45,8.1,8.2],(t,l,s)=>{bg(.82);PP(t,s,W/2,H/2-110,150,'ph_zel','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',s.t0+.1,C.cyan);});
B('We will definitely respond to','ky03',3,(t,l,s)=>{dim(.55);q2('“WE WILL DEFINITELY RESPOND”','Volodymyr Zelensky',t,s,C.white,84);});
// ---------------- THE RESPONSE ----------------
S('That same night, the response',[35,53,4.6,4.9],(t,l,s)=>{night(.5);hl('643',t,s.t0,C.red,'',{fa:.12});drones([32,50.5],PL.moscow,t,s.t0+.2,7,{L:80,dur:3,gap:.25,noHit:true});APX('Illustrative routes');},{sx:[[0,'whoosh_long',-20]]});
S('On Wednesday morning, Russia\'s defence',[38,54,4.4,4.6],(t,l,s)=>{night(.45);dim(.35);counter(852,W/2,H/2-30,t,s.t0+.2,s.t0+1.6,{size:200,color:C.white});txt('DRONES “SHOT DOWN” · RUSSIAN CLAIM',W/2,H/2+70,{size:36,align:'center',ls:5,a:A(t,s.t0+.6),color:C.amber});});
S('Ukrainian drones overnight.',[38,54,4.5,4.4],R_);
S('If that figure is accurate,',[36,53,4.6,4.8],(t,l,s)=>{night(.45);[[31.5,50.6],[33,49.8],[34.5,49.5],[32,51.4]].forEach((f,i)=>drones(f,[37+i*1.4,54.5-i*.9],t,s.t0+i*.3,4,{L:70,dur:2.8,gap:.25,noHit:true}));chip('ONE OF THE LARGEST OF THE WAR',0,0,t,s.t0+.6,C.amber);APX('Illustrative');});
S('Russia has not shown evidence',[38,54,4.6,4.7],(t,l,s)=>{bg(.85);photoCard('img_mod852',W/2,H/2-40,780,t,s.t0+.1,'RUSSIAN DEFENCE MINISTRY · TELEGRAM · 2 DEC');chip('NOT INDEPENDENTLY VERIFIED',0,0,t,s.t0+.9,C.amber);});
S('According to Moscow\'s mayor, Sergei',[37.62,55.75,6.6,6.7],(t,l,s)=>{bg(.82);PP(t,s,W/2,H/2-110,150,'ph_sobyanin','flag_ru','SERGEI SOBYANIN','MAYOR OF MOSCOW',s.t0+.1,C.red);});
S('four hundred twelve drones flew',[37.62,55.75,6.2,6.6],(t,l,s)=>{night(.4);drones([35.5,54.2],PL.moscow,t,s.t0,6,{L:70,dur:2.6,gap:.25,noHit:true});counter(412,W/2,200,t,s.t0+.2,s.t0+1.4,{size:130,color:C.white});txt('TOWARD MOSCOW REGION',W/2,270,{size:32,align:'center',ls:5,a:A(t,s.t0+.5),color:C.amber});APX('Illustrative');});
S('One hundred twenty-four of them',[37.62,55.75,7.4,7.7],(t,l,s)=>{bg(.85);photoCard('img_sob',W/2,H/2-30,1000,t,s.t0+.1,'MOSCOW MAYOR SERGEI SOBYANIN · TELEGRAM · 2 DEC');});
S('Moscow\'s airports were put under',[37.6,55.7,7.6,7.8],(t,l,s)=>{[[PL.vnuk,'VNUKOVO'],[PL.dom,'DOMODEDOVO'],[PL.sher,'SHEREMETYEVO']].forEach(([p,n],i)=>{pin(p,t,s.t0+i*.3,C.amber,60);site(p,n,'',t,s.t0+.2+i*.3,{dx:i==1?60:-260,dy:i==2?-110:110,col:C.amber,size:26});});});
S('At Vnukovo airport, the restrictions',[37.29,55.60,8.6,8.9],(t,l,s)=>{pin(PL.vnuk,t,s.t0,C.amber,70);counter(11,W/2,200,t,s.t0+.3,s.t0+1.2,{size:130,color:C.amber,suf:' HRS'});txt('VNUKOVO RESTRICTED',W/2,270,{size:32,align:'center',ls:5,a:A(t,s.t0+.5)});});
S('Airports in Kaluga, Penza, Samara',[43,53.5,4.8,5.0],(t,l,s)=>{hl('643',t,s.t0,C.red,'',{fa:.1});[[PL.kaluga,'KALUGA'],[PL.penza,'PENZA'],[PL.samara,'SAMARA'],[PL.saratov,'SARATOV']].forEach(([p,n],i)=>{const t1=s.t0+.2+i*.45;pin(p,t,t1,C.amber,50);site(p,n,'',t,t1+.1,{dx:-150,dy:-90,col:C.amber,size:24});});});
S('Drone alerts were reported in',[42,54,4.2,4.4],(t,l,s)=>{hl('643',t,s.t0,C.red,'',{fa:.18});counter(23,W/2,200,t,s.t0+.2,s.t0+1.2,{size:130,color:C.red});txt('RUSSIAN REGIONS ON DRONE ALERT',W/2,270,{size:32,align:'center',ls:5,a:A(t,s.t0+.5)});});
S('Russian officials say three people',[33.5,52.8,7.0,7.3],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.12});pin(PL.bryansk,t,s.t0,C.red,60);site(PL.bryansk,'BRYANSK REGION','Russian officials: 3 killed',t,s.t0+.3,{dx:-320,dy:-130,col:C.red,size:28});});
S('Two cargo ships were damaged',[39.4,47.1,8.0,8.3],(t,l,s)=>{pin(PL.azov,t,s.t0,C.amber,60);site(PL.azov,'PORT OF AZOV','2 cargo ships damaged',t,s.t0+.3,{dx:-320,dy:-130,col:C.amber,size:28});unitPNG('ship',[39.45,47.08],t,s.t0+.5,120,{dy:10});});
S('Ukraine\'s general staff also claims',[31,59.9,7.2,7.5],(t,l,s)=>{pin(PL.morozov,t,s.t0+.2,C.red,60);site(PL.morozov,'MISSILE FUEL PLANT','Near St Petersburg · Ukrainian claim',t,s.t0+.4,{dx:-360,dy:-130,col:C.red,size:28});const t1=at('Russia\'s Iskander ballistic missiles');if(t>t1)unitPNG('launcher',[31.3,59.85],t,t1,200,{dy:120});});
S('that makes fuel components for',[31.1,59.9,7.5,7.7],R_);
S('the same kind of missile',[31.5,50.9,6.0,6.2],(t,l,s)=>{bmAttack(PL.kursk,PL.kyiv,t,s.t0,{dur:2});chip('THE MISSILE UKRAINE CAN’T STOP OVER KYIV',0,0,t,s.t0+.5,C.red);APX('Illustrative');});
S('It also claims it destroyed',[34.1,57.65,7.4,7.7],(t,l,s)=>{pin(PL.tver,t,s.t0,C.red,60);site(PL.tver,'TVER REGION AIRFIELD','Ukrainian claim',t,s.t0+.3,{dx:-330,dy:-130,col:C.red,size:28});pimg('flagx_mig31',W/2+300,H/2+150,460,A(t,s.t0+.6));});
S('Neither claim has been independently',[33,57,6.0,6.2],(t,l,s)=>{dim(.5);chip('NOT INDEPENDENTLY VERIFIED',0,0,t,s.t0+.1,C.amber);});
S('So within twenty-four hours, Russia',[34,52.5,4.6,4.8],(t,l,s)=>{hl('804',t,s.t0,C.cyan,'',{fa:.15});hl('643',t,s.t0,C.red,'',{fa:.12});bmAttack(PL.kursk,PL.kyiv,t,s.t0+.2,{dur:2});const t1=at('Ukraine answered with a wave');if(t>t1)drones([32,50.6],PL.moscow,t,t1,5,{L:70,dur:2.4,gap:.25,noHit:true});APX('Illustrative');});
S('and Ukraine answered with a',[36,54,4.8,4.6],R_);
// ---------------- NATO ----------------
B('And on Wednesday, NATO\'s foreign','hqa',0,(t,l,s)=>{dim(.2);chip('BRUSSELS · NATO FOREIGN MINISTERS',0,0,t,s.t0+.4,C.cyan);},{sx:[[0,'whoosh_long',-20]]});
S('Before the meeting, NATO Secretary',[4.42,50.88,8,8.1],(t,l,s)=>{bg(.82);PP(t,s,W/2,H/2-110,150,'ph_rutte','flag_nato','MARK RUTTE','NATO SECRETARY GENERAL',s.t0+.1,C.cyan);});
B('Does Russia know where NATO\'s','hqee',0,(t,l,s)=>{dim(.3);kin('RED LINES?',W/2,H/2-30,t,s.t0+.2,s.t1+.3,140,C.red,{ls:8});});
B('His answer was careful.','hqf',0,(t,l,s)=>{dim(.25);});
S('On Article Five, NATO\'s promise',[12,52,3.9,4.1],(t,l,s)=>{natoE(t,s.t0-1,.25);kin('ARTICLE 5',W/2,H/2-40,t,s.t0+.1,s.t1+.3,150,C.cyan,{ls:8});const t1=at('an attack on one member');if(t>t1)txt('AN ATTACK ON ONE = AN ATTACK ON ALL',W/2,H/2+60,{size:40,align:'center',ls:5,a:A(t,t1),color:C.white});});
B('he said the alliance is','hqw',0,(t,l,s)=>{dim(.55);q2('“ALWAYS A LITTLE BIT AMBIGUOUS”','Mark Rutte, NATO Secretary General',t,s,C.white,76);});
B('But he added, I can','hqlt',0,(t,l,s)=>{dim(.55);q2('“PRETTY MUCH FOR SURE THEY KNOW”','Mark Rutte, NATO Secretary General',t,s,C.cyan,76);});
B('Then a warning.','hqb',0,(t,l,s)=>{dim(.2);});
S('This is a defensive alliance,',[30,54,4.4,4.6],(t,l,s)=>{natoE(t,s.t0-1,.2);hl('643',t,s.t0,C.red,'',{fa:.15});dim(.35);const t1=at('if necessary, we will be');kin('“IF NECESSARY, WE WILL BE',W/2,H/2-60,t,t1,s.t1+.3,74,C.white,{ls:2});kin('STRONGER THAN THE RUSSIANS”',W/2,H/2+30,t,t1+.5,s.t1+.3,74,C.cyan,{ls:2});txt('Mark Rutte, NATO Secretary General',W/2,H/2+100,{size:26,align:'center',a:A(t,t1+.8),color:C.amber,ls:3});});
B('but the Russians know:','rut',3.4,(t,l,s)=>{const t1=at('if necessary, we will be');if(t>t1)chip('“WE WILL BE STRONGER THAN THE RUSSIANS”',0,330,t,t1,C.cyan);});
B('He also said NATO\'s thirty-two','hqw',5,(t,l,s)=>{dim(.35);counter(32,W/2,H/2-40,t,s.t0+.2,s.t0+1.2,{size:160,color:C.cyan});txt('ALLIES · “NO THREAT TO RUSSIA”',W/2,H/2+50,{size:38,align:'center',ls:5,a:A(t,s.t0+.5)});});
B('Poland, meanwhile, has promised that','hqpl',0,(t,l,s)=>{dim(.2);const t1=at('Polish support will come immediately');if(t>t1)chip('POLAND: SUPPORT “IMMEDIATELY”',0,0,t,t1,C.cyan);});
B('For the countries closest to','hqro',0,(t,l,s)=>{dim(.15);});
S('Poland, the Baltic states and',[25,51,4.6,4.8],(t,l,s)=>{EAST.forEach((c,i)=>hl(c,t,s.t0-1,C.cyan,'',{fa:.22}));hl('643',t,s.t0,C.red,'',{fa:.12});[[23.9,51.6],[24.9,55.6],[27.2,56.6],[27.6,59.2],[28.6,45.4]].forEach((p,i)=>ping(p,t,s.t0+.2+i*.3,C.red,50));chip('ALL HAVE SEEN RUSSIAN DRONES OR MISSILES',0,0,t,s.t0+1.2,C.red);APX('Illustrative');});
S('America\'s Secretary of State, Marco',[4.42,50.88,8.1,8.2],(t,l,s)=>{bg(.82);PP(t,s,W/2,H/2-110,150,'ph_rubio','flag_us','MARCO RUBIO','U.S. SECRETARY OF STATE',s.t0+.1,C.cyan);const t1=at('how the allies share the');if(t>t1)chip('TALKS: WHO PAYS FOR DEFENCE',0,0,t,t1,C.cyan);});
// ---------------- WHY IT MATTERS ----------------
S('So why does a piece',[30.52,50.45,8.6,8.9],(t,l,s)=>{dim(.35);kin('WHY IT MATTERS',W/2,H/2-30,t,s.t0+.2,s.t1+.3,120,C.white,{ls:8});},{sx:[[0,'whoosh_long',-20]]});
S('Because of who was standing',[30.515,50.452,10.0,10.5],(t,l,s)=>{resPin(t,s.t0);const t1=at('is not a military target');if(t>t1)chip('NOT A MILITARY TARGET',0,0,t,t1,C.cyan);APX('Location approximate');});
B('Diplomatic buildings are protected under','ky06',0,(t,l,s)=>{dim(.45);kin('PROTECTED UNDER INTERNATIONAL LAW',W/2,H/2-30,t,s.t0+.1,s.t1+.3,80,C.white,{ls:3});});
S('Under the Vienna Convention on',[16.37,48.21,9.0,9.3],(t,l,s)=>{dim(.45);kin('VIENNA CONVENTION · 1961',W/2,220,t,s.t0+.1,s.t1+.3,90,C.cyan,{ls:4});const t1=at('an ambassador\'s private home has');if(t>t1)chip('AMBASSADOR’S HOME = SAME PROTECTION AS EMBASSY',0,0,t,t1,C.amber);});
S('an ambassador\'s private home has',[16.37,48.21,9.3,9.5],R_);
S('Britain and Russia are both',[18,54,3.9,4.1],(t,l,s)=>{hl('826',t,s.t0,C.cyan,'',{fa:.3});hl('643',t,s.t0,C.red,'',{fa:.18});chip('BOTH BOUND BY IT',0,0,t,s.t0+.3,C.white);});
S('Russia\'s own embassy in London',[-0.191,51.509,11.6,11.9],(t,l,s)=>{pin(PL.rusemb,t,s.t0,C.red,70);site(PL.rusemb,'RUSSIAN EMBASSY','Kensington, London · protected',t,s.t0+.3,{dx:-320,dy:-130,col:C.red,size:28});});
B('That is why London treats','ky08',0,(t,l,s)=>{dim(.25);chip('EVEN MINOR DAMAGE IS SERIOUS',0,0,t,s.t0+.2,C.amber);});
B('If diplomatic homes can be','ky03',0,(t,l,s)=>{dim(.2);});
B('and every NATO mission still','hqb',10,(t,l,s)=>{dim(.2);chip('EVERY NATO MISSION MORE EXPOSED',0,0,t,s.t0+.2,C.red);});
B('When one is damaged, even','ky12',0,(t,l,s)=>{dim(.15);});
B('Britain has staff in that','ky09',2,(t,l,s)=>{dim(.2);});
B('This time, the damage was','ky05',2,(t,l,s)=>{dim(.3);chip('THIS TIME: MINOR DAMAGE',0,0,t,s.t0+.1,C.cyan);const t1=at('Next time, there may be');if(t>t1)chip('NEXT TIME?',0,0,t,t1,C.red);});
B('And that is the question','ky10',0,(t,l,s)=>{dim(.2);});
B('If the attacks on Kyiv','nov20a',0,(t,l,s)=>{dim(.15);});
B('the risk to the diplomats,','ky07',0,(t,l,s)=>{dim(.2);chip('DIPLOMATS · AID WORKERS · CONTRACTORS',0,0,t,s.t0+.3,C.amber);});
// ---------------- WATCH LIST ----------------
B('Here is what we will','plfb',0,(t,l,s)=>{dim(.3);},{sx:[[0,'whoosh_long',-20]]});
S('First, London.',[-0.13,51.505,9.6,10],(t,l,s)=>{tag('1 · LONDON',t,s.t0,C.amber);pin(PL.london,t,s.t0+.2,C.cyan,70);const t1=at('new sanctions, or more air');if(t>t1)chip('SANCTIONS? AIR DEFENCE FOR KYIV?',0,0,t,t1,C.cyan);});
S('If it now announces new',[-0.14,51.51,10.6,10.9],R_);

B('Second, Poland\'s skies.','migb',2,(t,l,s)=>{dim(.2);tag('2 · POLAND’S SKIES',t,s.t0,C.amber);});
B('Every large Russian strike on','plfb',12,(t,l,s)=>{dim(.15);});
S('If a missile or drone',[23.5,51,6.0,6.3],(t,l,s)=>{hl('616',t,s.t0-1,C.cyan,'',{fa:.22});strike([26.5,50.6],[22.8,51.0],t,s.t0+.2,2.2,{png:'khside',L:100,bend:.05,col:C.red});const t1=at('the question of NATO\'s red');if(t>t1)chip('RED LINES: NO LONGER THEORETICAL',0,0,t,t1,C.red);APX('Illustrative');});
B('the question of NATO\'s red','tko',8,(t,l,s)=>{dim(.25);chip('RED LINES: NO LONGER THEORETICAL',0,0,t,s.t0+.2,C.red);});
S('And third, Moscow\'s answer to',[37.62,55.75,6.6,6.9],(t,l,s)=>{tag('3 · MOSCOW’S ANSWER',t,s.t0,C.amber);night(.35);pin(PL.moscow,t,s.t0+.2,C.red,70);});
B('Ukraine has shown it can','rzeb',0,(t,l,s)=>{dim(.25);chip('AIRPORTS CAN BE SHUT IN ONE NIGHT',0,0,t,s.t0+.3,C.amber);});
B('If Russia\'s next strike on','kyc1',14,(t,l,s)=>{dim(.2);const t1=at('more foreign buildings will be');if(t>t1)chip('MORE FOREIGN BUILDINGS IN THE BLAST ZONE',0,0,t,t1,C.red);});
B('For now, Britain\'s ambassador is','hqa',6,(t,l,s)=>{dim(.25);});
S('NATO says Russia knows its',[25,52,4.4,4.6],(t,l,s)=>{natoE(t,s.t0,.2);hl('643',t,s.t0,C.red,'',{fa:.14});const t1=at('both Kyiv and Moscow are');if(t>t1){night(.4);pin(PL.kyiv,t,t1+.1,C.cyan,60);pin(PL.moscow,t,t1+.3,C.red,60);}});
S('This is Northbound.',[25,52,4.6,4.7],(t,l,s)=>{natoE(t,s.t0-1,.15);endcard(t,s.t0+.2);},{endcard:true});
// endcard anchor: at('Subscribe, so you don\'t miss')
function natoE(t,t0,fa=.22){['616','440','428','233','642','276','826','246','752','578','208','250','380','724','528','056','203','703','348','100','300','191','705','620','008','499','807','442','352','840','124'].forEach((c,i)=>hl(c,t,t0+i*.02,C.cyan,'',{fa}));}
// ======================= build timeline =======================
SH.sort((a,b)=>a.t0-b.t0);
// snap every cut to a sentence start so scenes never change mid-sentence (owner rule)
{const SS=(window.ANCH.SS||[]).map(x=>Tq(Math.max(0,x-0.06)));if(SS.length){SH.forEach(s=>{if(s.t0<0.05)return;let b=null,bd=1e9;SS.forEach(x=>{const d=Math.abs(x-s.t0);if(d<bd){bd=d;b=x;}});if(bd>0.6){s.t0snap=s.t0;s.dsn=0;}else{s.t0snap=b;s.dsn=bd;}});
 const keep=[];SH.forEach(s=>{if(s.t0<0.05){keep.push(s);return;}const o=keep.find(k=>Math.abs((k.t0snap??k.t0)-s.t0snap)<0.01);if(o){if(s.dsn<o.dsn||(s.kind==='clip'&&o.kind!=='clip'&&s.dsn<1.2)){keep.splice(keep.indexOf(o),1,s);}}else keep.push(s);});
 SH.length=0;keep.forEach(s=>{if(s.t0snap!=null)s.t0=s.t0snap;SH.push(s);});SH.sort((a,b)=>a.t0-b.t0);}}
// drop zero-length duplicates (two shots on the same anchor): keep the later-defined one only if distinct start
for(let i=SH.length-1;i>0;i--){if(SH[i].t0-SH[i-1].t0<0.6){SH[i].t0=Tq(SH[i-1].t0+0.6);}}
SH.forEach((s,i)=>{s.t1=i+1<SH.length?SH[i+1].t0:END;});
let ci=0;SH.forEach(s=>{if(s.kind==='clip'){s.id='c'+(++ci);}});
const FIRST_END=SH.find(s=>s.endcard)?.t0??END;
K=[];let last=null;SH.forEach((s,i)=>{if(s.kind!=='map'){if(last)K.push([s.t0+.002,...last],[s.t1-.004,...last]);return;}const [lo,la,z0,z1,lo1=lo,la1=la]=s.cam;
  const dd=s.t1-s.t0,zi=s.ae?0:(s.zin??.75);K.push([s.t0,lo,la,z0-zi],[s.t0+Math.min(1.1,dd*.35),lo+(lo1-lo)*.1,la+(la1-la)*.1,z0-zi*.08],[s.t1-.004,lo1,la1,z1+(s.ae?0:.18)]);last=[lo1,la1,z1];});
K.sort((a,b)=>a[0]-b[0]);
const CL=SH.filter(s=>s.kind==='clip').map(s=>[s.id,s.file,s.ss,s.t0,+(s.t1-s.t0).toFixed(4),s.cap]);
const SX=[];SH.forEach(s=>{(s.sx||[]).forEach(([d,n,g])=>SX.push([+(s.t0+d).toFixed(2),n,g]));});
window.TL={K,CL,SKIP:[],SH:SH.map(s=>[s.t0,s.t1,s.kind,s.a,s.id||'']),SX,END,LENS:[]};
const FRC={};window.FR=null;
window.prepFrame=async function(t){let s=SH[0];for(const x of SH){if(x.t0<=t+1e-6)s=x;else break;}if(s.kind!=='clip'){window.FR=null;return;}
  const n=Math.max(1,Math.round((t-s.t0)*FPS)+1);const src=`cl/${s.id}/${String(n).padStart(5,'0')}.jpg`;
  const im=new Image();im.src=src;try{await im.decode();window.FR=im;}catch(e){}};
window.renderFrame=function(t){
  window.PHU=new Set();window.T_=t;
  let s=SH[0];for(const x of SH){if(x.t0<=t+1e-6)s=x;else break;}
  if(s.kind==='clip'){ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);const fq=t-s.t0;if(window.FR){let kz=0,dx=0,dy=0;(s.hit||[]).forEach(h=>{const d=fq-h;if(d>=0&&d<.8){const e=Math.exp(-d*6);kz+=.07*e;dx+=Math.sin(d*90)*22*e;dy+=Math.cos(d*77)*16*e;}});const sc=1+kz;ctx.drawImage(window.FR,-W*(sc-1)/2+dx,-H*(sc-1)/2+dy,W*sc,H*sc);}{const g=ctx.createRadialGradient(W*(.15+.7*((fq*.08+s.t0*.37)%1)),H*.2,10,W*.5,H*.4,W*.8);g.addColorStop(0,'rgba(255,170,90,.16)');g.addColorStop(.4,'rgba(255,120,60,.05)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();}if(fq<.24)glitch(t,(1-fq/.24)*.85);ctx.save();ctx.globalAlpha=.06;ctx.fillStyle='#000';for(let y=0;y<H;y+=4)ctx.fillRect(0,y,W,1);ctx.restore();(s.hit||[]).forEach(h=>{const d=fq-h;if(d>=0&&d<.35){ctx.fillStyle='rgba(255,240,220,'+(.45*(1-d/.35))+')';ctx.fillRect(0,0,W,H);}});ctx.save();s.g(t,t-s.t0,s);ctx.restore();hudB(t);cap(s.cap,t);}
  else{{let dx=0,dy=0;const ft=t-s.t0;(s.shk||[]).forEach(([h,amp])=>{const d=ft-h;if(d>=0&&d<.7){const e=Math.exp(-d*6)*amp;dx+=Math.sin(d*85)*20*e;dy+=Math.cos(d*71)*14*e;}});setCam(t,dx,dy);window._sh=[dx,dy];}ctx.globalAlpha=1;ctx.filter='none';drawSat(...(window._sh||[0,0]));borders(.8);if(s.ae)aeUnder(t);ctx.save();s.f(t,t-s.t0,s);ctx.restore();if(s.ae){aeTilt(t);hud(1,t);}if(s.g){ctx.save();s.g(t,t-s.t0,s);ctx.restore();}if(!s.ae&&t<FIRST_END)hud(.5,t);credit(t<FIRST_END?0.85:0);}
  if(window.chipFlush)chipFlush();
  const ft=t-s.t0;if(ft>=0&&ft<.14&&s.t0>0.01){ctx.fillStyle=`rgba(255,255,255,${.2*(1-ft/.14)})`;ctx.fillRect(0,0,W,H);}
  ctx.globalAlpha=1;ctx.drawImage(vig,0,0);ctx.save();ctx.globalAlpha=.05;ctx.globalCompositeOperation='overlay';ctx.drawImage(grain[Math.floor(t*24)%6],0,0,W,H);ctx.restore();
  if(false&&window.PHU.size){txt('PHOTOS — '+[...window.PHU].join(' · '),60,s.kind==='clip'?H-64:H-40,{size:15,font:'Inter',weight:600,color:'rgba(225,230,240,.75)',ls:.5});}
  const fade=prog(t,END-1.0,END);if(fade>0){ctx.fillStyle=`rgba(0,0,0,${fade})`;ctx.fillRect(0,0,W,H);}
};
