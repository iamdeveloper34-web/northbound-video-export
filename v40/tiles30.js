const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const EP=process.env.EP||'v30';const ROOT=path.join(__dirname,'..');
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.end(d);});});
(async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1920,height:1080}});
 await pg.goto(`http://127.0.0.1:${srv.address().port}/${EP}/index.html`);await pg.evaluate(()=>window.ready);
 const keys=await pg.evaluate(()=>{const S=new Set();const END=window.ANCH.END;
  for(let t=0;t<=END;t+=0.2){const c=cam(t);const Z=c.z;const tz=Math.min(13,Math.ceil(Z-1e-9));const n=2**tz;
   const px=(c.lon+180)/360*256*n;const s=Math.sin(c.lat*Math.PI/180);const py=(0.5-Math.log((1+s)/(1-s))/(4*Math.PI))*256*n;
   const f=2**(Z-tz);const x0=Math.floor((px-(1920/2+260)/f)/256),x1=Math.floor((px+(1920/2+260)/f)/256),y0=Math.floor((py-(1080/2+260)/f)/256),y1=Math.floor((py+(1080/2+260)/f)/256);
   for(let X=x0;X<=x1;X++)for(let Y=y0;Y<=y1;Y++){if(Y<0||Y>=n)continue;S.add(`${tz}/${((X%n)+n)%n}/${Y}`);}}
  return [...S];});
 fs.writeFileSync(path.join(__dirname,'need_tiles.json'),JSON.stringify(keys));console.log('need',keys.length);await b.close();srv.close();})();
