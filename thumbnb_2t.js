const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
// node thumbnb12hd.js "TEXT" thumbnb12/A  -> A_HD.jpg (1920x1080) + A.jpg (1280x720)
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.end(d);});});
const TXT=process.argv[2],OUT=process.argv[3],SRC=process.argv[4]||'thumbnb12/src.jpg',DY=+(process.argv[5]||70);
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1920,height:1080}});
 pg.on('pageerror',e=>console.log('ERR',e.message));
 await pg.goto(`http://127.0.0.1:${srv.address().port}/thumbnb12/blank.html`);
 await pg.evaluate(()=>document.fonts.load('700 50px O'));
 const url=await pg.evaluate(async([T,S,DY])=>{const im=new Image();im.src=S;await im.decode();
  const W=1920,H=1080,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const k=Math.max(W/im.width,H/im.height);x.drawImage(im,(W-im.width*k)/2,(H-im.height*k)/2-DY,im.width*k,im.height*k);
  const y0=880;x.fillStyle='#fdfdfd';x.fillRect(0,y0,W,H-y0);
  // red BREAKING tab
  x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=18;x.fillStyle='#fff';x.fillRect(28,780,372,100);x.restore();
  x.fillStyle='#e3141b';x.fillRect(34,786,360,94);x.fillStyle='#fff';x.font='700 70px O';x.textAlign='center';x.textBaseline='middle';x.fillText('BREAKING',214,836);
  // headline two-tone: first words black, last word white on red box (upright)
  const ws=T.split(' '),A1=ws.slice(0,-1).join(' '),A2=ws[ws.length-1];
  let fs=200,pad=26,gap=30;const fit=()=>{x.font=`700 ${fs}px O`;return x.measureText(A1).width+gap+x.measureText(A2).width+pad*2;};
  while(fit()>W-80){fs-=2;}
  const w1=x.measureText(A1).width,w2=x.measureText(A2).width,tot=w1+gap+w2+pad*2,sx0=(W-tot)/2,cyb=(y0+H)/2+4;
  x.textBaseline='middle';x.textAlign='left';x.fillStyle='#050505';x.fillText(A1,sx0,cyb);
  const bx=sx0+w1+gap;x.fillStyle='#e3141b';x.fillRect(bx,y0+16,w2+pad*2,H-y0-26);x.fillStyle='#fff';x.fillText(A2,bx+pad,cyb);
  // compass bug
  const cx=960,cy=88,R=74;x.save();x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=24;x.fillStyle='#d9a521';x.beginPath();x.arc(cx,cy,R+8,0,7);x.fill();x.restore();
  const g=x.createRadialGradient(cx-20,cy-25,8,cx,cy,R);g.addColorStop(0,'#1d3558');g.addColorStop(1,'#081426');x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
  x.strokeStyle='#d9a521';x.lineWidth=3;x.beginPath();x.arc(cx,cy,R-10,0,7);x.stroke();
  for(let i=0;i<4;i++){const a=i*Math.PI/2;x.save();x.translate(cx,cy);x.rotate(a);x.fillStyle=i%2?'#cfd6e0':'#f2c443';x.beginPath();x.moveTo(0,-R+16);x.lineTo(11,0);x.lineTo(0,0);x.fill();x.fillStyle=i%2?'#8d97a6':'#b98712';x.beginPath();x.moveTo(0,-R+16);x.lineTo(-11,0);x.lineTo(0,0);x.fill();x.restore();}
  x.fillStyle='#f2c443';x.beginPath();x.arc(cx,cy,5,0,7);x.fill();
  const s=document.createElement('canvas');s.width=1280;s.height=720;const sx=s.getContext('2d');sx.imageSmoothingQuality='high';sx.drawImage(c,0,0,1280,720);
  return [c.toDataURL('image/jpeg',.95),s.toDataURL('image/jpeg',.92)];},[TXT,'/'+SRC,DY]);
 fs.writeFileSync(OUT+'_HD.jpg',Buffer.from(url[0].split(',')[1],'base64'));fs.writeFileSync(OUT+'.jpg',Buffer.from(url[1].split(',')[1],'base64'));
 await b.close();srv.close();console.log('ok');})();
