// ---------- small helpers ----------
function drone(x,y,ang,sc,a){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.rotate(ang);ctx.scale(sc,sc);ctx.fillStyle=C.cyan;ctx.shadowColor=C.cyan;ctx.shadowBlur=14;ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(-18,-4);ctx.lineTo(-22,0);ctx.lineTo(-18,4);ctx.closePath();ctx.fill();ctx.fillRect(-2,-30,8,60);ctx.fillRect(-22,-10,4,20);ctx.restore();}
const A=(t,t0,d=.3)=>cl((t-t0)/d);
function PN(t,s,x,y,r,img,name,role,t0,col=C.cyan,lab='b'){node({x,y,r,img,person:true,name,role,col,t0,t1:s.t1+2,lab},t);}
function N(t,s,x,y,r,img,name,role,t0,col=C.cyan,lab='b',person=false){node({x,y,r,img,person,name,role,col,t0,t1:s.t1+2,lab},t);}
function head(str,t,t0,o={}){const a=A(t,t0,.22);if(a<=0)return;const p=eo(A(t,t0,.5));const x=o.x??90,y=o.y??150,size=o.size||62,col=o.col||C.amber;
  ctx.save();ctx.font=`700 ${size}px Oswald`;ctx.letterSpacing=(o.ls??3)+'px';let w=ctx.measureText(str).width;if(o.sub){ctx.font=`600 ${o.ssize||28}px Inter`;ctx.letterSpacing='1px';w=Math.max(w,ctx.measureText(o.sub).width);}ctx.restore();
  ctx.save();ctx.globalAlpha=a*.85;ctx.fillStyle='rgba(4,8,16,.55)';ctx.fillRect(x-24,y-size-14,(w+48)*p,size+(o.sub?92:46));ctx.globalAlpha=a;ctx.fillStyle=col;ctx.fillRect(x-24,y-size-14,8,size+(o.sub?92:46));ctx.restore();
  ctx.save();ctx.beginPath();ctx.rect(x-24,y-size-14,(w+48)*p,size+(o.sub?92:46));ctx.clip();txt(str,x,y,{size,ls:o.ls??3,a,color:o.tc||C.white});
  if(o.sub)txt(o.sub,x,y+52,{size:o.ssize||28,font:'Inter',weight:600,color:o.sc||'#dfe4ec',a:A(t,t0+.25,.3),ls:1});ctx.restore();}
function big(lines,t,t0,o={}){const gap=o.gap||0;let tot=0;const L=lines.map(l=>({s:l[0],d:l[1]||0,c:l[2]||C.white,z:l[3]||110}));L.forEach(l=>tot+=l.z*1.15);let y=(o.y??H/2)-tot/2;
  L.forEach(l=>{y+=l.z*1.15;const a=A(t,t0+l.d,.18);if(a<=0)return;const p=eob(A(t,t0+l.d,.42));ctx.save();ctx.translate(W/2,y-l.z*.35);const sc=.8+.2*p;ctx.scale(sc,sc);txt(l.s,0,l.z*.35,{size:l.z,align:'center',color:l.c,a,ls:o.ls??6});ctx.restore();});}
function src(s,t,t0){txt('SOURCE: '+s,60,H-40,{size:18,font:'Inter',weight:600,color:'#b7c0cf',a:A(t,t0+.3,.3),ls:1});}
function lbl(ll,s,t,t0,o={}){const [x,y]=pr(ll);txt(s,x+(o.dx||0),y+(o.dy??-26),{size:o.size||30,font:o.font||'Oswald',weight:o.w||700,color:o.col||C.white,align:'center',a:A(t,t0,.3)*(o.a??1),ls:o.ls??4});}
function pin(ll,t,t0,col=C.red,r=10){const [x,y]=pr(ll);const a=A(t,t0,.2);if(a<=0)return;ping(x,y,t,col,a,r);ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=16;ctx.beginPath();ctx.arc(x,y,7*eob(A(t,t0,.4)),0,7);ctx.fill();ctx.restore();}
function arc(a,b,t,t0,t1,col=C.red,o={}){const A0=pr(a),B0=pr(b);const p=eo(prog(t,t0,t1));if(p<=0)return null;const h=o.h??Math.hypot(B0[0]-A0[0],B0[1]-A0[1])*.28;const mx=(A0[0]+B0[0])/2,my=(A0[1]+B0[1])/2-h;
  const q=u=>[(1-u)*(1-u)*A0[0]+2*(1-u)*u*mx+u*u*B0[0],(1-u)*(1-u)*A0[1]+2*(1-u)*u*my+u*u*B0[1]];ctx.save();ctx.globalAlpha=o.a??1;ctx.strokeStyle=col;ctx.lineWidth=o.w||3.5;ctx.shadowColor=col;ctx.shadowBlur=12;if(o.dash)ctx.setLineDash(o.dash);
  ctx.beginPath();for(let k=0;k<=40;k++){const [x,y]=q(k/40*p);k?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();ctx.setLineDash([]);const [hx,hy]=q(p);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(hx,hy,5,0,7);ctx.fill();ctx.restore();return [hx,hy,p];}
function bar(x,y,w,h,v,max,t,t0,col,lab,val){const p=eo(A(t,t0,.6));const a=A(t,t0,.2);if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(255,255,255,.08)';ctx.fillRect(x,y-h,w,h);
  const hh=h*v/max*p;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=20;ctx.fillRect(x,y-hh,w,Math.max(hh,v?0:4));ctx.restore();txt(val??String(Math.round(v*p)),x+w/2,y-hh-22,{size:72,align:'center',a,color:col});txt(lab,x+w/2,y+46,{size:26,font:'Inter',weight:800,align:'center',a,ls:3,color:'#dfe4ec'});}
function check(items,x,y,t,o={}){items.forEach(([s,t0,col],i)=>{const a=A(t,t0,.2);if(a<=0)return;const p=eo(A(t,t0,.4));const yy=y+i*(o.gap||92);ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(6,10,18,.82)';rr0(x-(1-p)*40,yy-40,o.w||820,70,12);ctx.fill();ctx.fillStyle=col||C.amber;ctx.fillRect(x-(1-p)*40,yy-40,8,70);ctx.restore();
  txt(o.num?String(i+1):'✓',x+44-(1-p)*40,yy+12,{size:38,align:'center',a,color:col||C.amber});txt(s,x+92-(1-p)*40,yy+12,{size:o.size||36,font:'Inter',weight:700,a});});}
function phoneIco(x,y,sc,a,col=C.white,t=0,ring=false){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(x+(ring?Math.sin(t*60)*3:0),y);ctx.scale(sc,sc);ctx.strokeStyle=col;ctx.lineWidth=5;ctx.shadowColor=col;ctx.shadowBlur=12;rr0(-22,-38,44,76,9);ctx.stroke();ctx.fillStyle=col;ctx.fillRect(-6,26,12,4);ctx.restore();}
function wave(x,y,w,h,t,a,col=C.red,amp=1){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.lineWidth=3;ctx.shadowColor=col;ctx.shadowBlur=10;ctx.beginPath();for(let i=0;i<=w;i+=4){const u=i/w;const e=Math.sin(u*Math.PI);const v=Math.sin(i*.09+t*22)*Math.sin(i*.023+t*7)*(.4+.6*rnd(Math.floor(i/8)+Math.floor(t*12)));const yy=y+v*h*e*amp;i?ctx.lineTo(x+i,yy):ctx.moveTo(x+i,yy);}ctx.stroke();ctx.restore();}
function shake(t,t0,amp=14){const k=Math.max(0,1-(t-t0)/.5);if(t<t0||k<=0)return;ctx.translate((rnd(Math.floor(t*60))-.5)*amp*k,(rnd(Math.floor(t*60)+7)-.5)*amp*k);}
function missile(x,y,ang,sc,a,col=C.red){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.rotate(ang);ctx.scale(sc,sc);ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=14;ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(10,-5);ctx.lineTo(-16,-5);ctx.lineTo(-22,-11);ctx.lineTo(-22,11);ctx.lineTo(-16,5);ctx.lineTo(10,5);ctx.closePath();ctx.fill();ctx.restore();}
function lock(x,y,sc,a,col=C.red){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(sc,sc);ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=9;ctx.shadowColor=col;ctx.shadowBlur=20;ctx.beginPath();ctx.arc(0,-30,26,Math.PI,0);ctx.stroke();rr0(-42,-30,84,70,10);ctx.fill();ctx.fillStyle='#0b1220';ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.fill();ctx.fillRect(-3,0,6,20);ctx.restore();}
function bg(a=.62){dim(a);}
function card(x,y,w,h,a,col){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(6,10,18,.86)';rr0(x,y,w,h,16);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=col;ctx.fillRect(x,y+16,6,h-32);ctx.restore();}
function Q(t,s,text,srcs,attrib,hl,o={}){doc({t0:s.t0+(o.d||0),t1:s.t1+1,x:o.x??(W-(o.w||1100))/2,y:o.y??300,w:o.w||1100,text,src:srcs,attrib,hl:hl??.5,size:o.size||44,side:o.side||'r',rot:o.rot||-1},t);}
function lanes(t,a,n,t0,col=C.white){if(a<=0)return;const s1=dashLine(LANE1,1,{color:'rgba(140,200,255,.45)',w:2,a,dash:[6,10],glow:0}),s2=dashLine(LANE2,1,{color:'rgba(140,200,255,.45)',w:2,a,dash:[6,10],glow:0});
  for(let i=0;i<n;i++){const sp=i%2?s1:s2;const u=((t-t0)*.05+i/n*1.0)%1;const [x,y,an]=along(sp,u);cargo(x,y,an,.42,a*A(t,t0+i*.03,.2));}}

// ---------- After-Effects style 3D map (opening / ending) ----------
const STARS=[...Array(140)].map((_,i)=>[rnd(i*3+1)*W,rnd(i*3+2)*H*.2,rnd(i*3+3)]);
function aeUnder(t){ctx.save();ctx.globalCompositeOperation='soft-light';ctx.fillStyle='rgba(30,150,220,.45)';ctx.fillRect(0,0,W,H);ctx.restore();
  ctx.save();ctx.strokeStyle='rgba(130,215,255,.18)';ctx.lineWidth=1.3;for(let lo=48;lo<=66;lo+=.5){const a=pr([lo,18]),b=pr([lo,34]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}
  for(let la=18;la<=34;la+=.5){const a=pr([48,la]),b=pr([66,la]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}ctx.restore();
  ctx.save();ctx.beginPath();for(const f of G10)path(f);ctx.strokeStyle='rgba(120,220,255,.95)';ctx.lineWidth=2.4;ctx.shadowColor='#46d2ff';ctx.shadowBlur=18;ctx.stroke();ctx.globalAlpha=.22;ctx.lineWidth=9;ctx.stroke();ctx.restore();
  const [hx,hy]=pr(window.AEC||PL.hormuz);for(let k=0;k<3;k++){const ph=((t*.5)+k/3)%1;ctx.save();ctx.globalAlpha=(1-ph)*.7;ctx.strokeStyle='#7fe0ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(hx,hy,30+ph*260,0,7);ctx.stroke();ctx.restore();}}
function aeTilt(t){tctx.clearRect(0,0,W,H);tctx.drawImage(cv,0,0);const hz=H*.17;
  const sky=ctx.createLinearGradient(0,0,0,hz+40);sky.addColorStop(0,'#030a1c');sky.addColorStop(.7,'#0d2f5c');sky.addColorStop(1,'#3d8fd0');ctx.fillStyle=sky;ctx.fillRect(0,0,W,hz+4);
  ctx.save();STARS.forEach(([x,y,b])=>{ctx.globalAlpha=.25+.6*b*(.6+.4*Math.sin(t*2+b*9));ctx.fillStyle='#cfe9ff';ctx.fillRect(x,y,1.6,1.6);});ctx.restore();
  const B=3,p=.62,rot=Math.sin(t*.25)*.012;ctx.save();ctx.translate(W/2,H/2);ctx.rotate(rot);ctx.translate(-W/2,-H/2);
  for(let y=hz;y<H+40;y+=B){const u=(y-hz)/(H-hz),u2=(y+B-hz)/(H-hz);const v0=Math.pow(cl(u),p)*H,v1=Math.pow(cl(u2),p)*H;const sc=1+1.15*u;const sw=W/sc;ctx.drawImage(TC,(W-sw)/2,v0,sw,Math.max(1,v1-v0),-30,y,W+60,B+.7);}
  ctx.restore();
  const hg=ctx.createLinearGradient(0,hz-30,0,hz+330);hg.addColorStop(0,'rgba(150,215,255,.85)');hg.addColorStop(.25,'rgba(90,170,240,.38)');hg.addColorStop(1,'rgba(40,100,200,0)');ctx.fillStyle=hg;ctx.fillRect(0,hz-30,W,360);
  // bloom
  tctx.clearRect(0,0,W,H);tctx.drawImage(cv,0,0);ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.2;ctx.filter='blur(14px)';ctx.drawImage(TC,0,0);ctx.filter='none';ctx.restore();
  // light sweep
  const sx=((t*.22)%1.6-.3)*W;ctx.save();ctx.globalCompositeOperation='lighter';const lg=ctx.createLinearGradient(sx-260,0,sx+260,0);lg.addColorStop(0,'rgba(120,200,255,0)');lg.addColorStop(.5,'rgba(120,200,255,.10)');lg.addColorStop(1,'rgba(120,200,255,0)');ctx.fillStyle=lg;ctx.transform(1,0,-.35,1,0,0);ctx.fillRect(sx-260,0,520,H);ctx.restore();
  // lens flare
  const fx=W*.8,fy=hz-8;ctx.save();ctx.globalCompositeOperation='lighter';let g=ctx.createRadialGradient(fx,fy,0,fx,fy,420);g.addColorStop(0,'rgba(255,240,215,.75)');g.addColorStop(.08,'rgba(255,200,140,.32)');g.addColorStop(1,'rgba(255,140,60,0)');ctx.fillStyle=g;ctx.fillRect(fx-420,fy-420,840,840);
  ctx.fillStyle='rgba(255,220,180,.35)';ctx.fillRect(0,fy-1.5,W,3);[[.3,40,.18],[.55,24,.14],[.8,70,.08]].forEach(([k,r,a])=>{const x=fx+(W/2-fx)*k*2,y=fy+(H/2-fy)*k*2;const q=ctx.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(150,210,255,${a})`);q.addColorStop(1,'rgba(150,210,255,0)');ctx.fillStyle=q;ctx.fillRect(x-r,y-r,2*r,2*r);});ctx.restore();
  const vg=ctx.createRadialGradient(W/2,H*.55,H*.35,W/2,H*.55,H*1.1);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,8,20,.55)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);}
