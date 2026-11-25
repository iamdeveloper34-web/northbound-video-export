const http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const EP=process.env.EP||'v24';
const {chromium}=require('playwright');
const mime={'.html':'text/html','.js':'application/javascript','.woff2':'font/woff2','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});r.end(d);});});
(async()=>{
  await new Promise(r=>srv.listen(0,r));const port=srv.address().port;
  const mode=process.argv[2];
  const b=await chromium.launch({args:['--disable-web-security']});const pg=await b.newPage({viewport:{width:1920,height:1080}});
  pg.on('console',m=>console.log('PAGE:',m.text()));pg.on('pageerror',e=>console.log('ERR:',e.message));
  await pg.goto(`http://127.0.0.1:${port}/${EP}/index.html`);await pg.evaluate(()=>window.ready);
  if(mode==='dump'){fs.writeFileSync(EP+'/tl.json',JSON.stringify(await pg.evaluate(()=>window.TL)));console.log('dumped');}
  else if(mode==='stills'){
    fs.mkdirSync(EP+'/stills',{recursive:true});
    for(const t of process.argv.slice(3).map(Number)){const t0=Date.now();await pg.evaluate(async t=>{await window.prepFrame(t);renderFrame(t);},t);
      await pg.locator('canvas').screenshot({path:`${EP}/stills/t${String(t).padStart(6,'0')}.png`});console.log(t,Date.now()-t0,'ms');}
  } else {
    const [a,bnd,out]=[+process.argv[3],+process.argv[4],process.argv[5]];const fps=30;
    const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',''+fps,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
    const n0=Math.round(a*fps),n1=Math.round(bnd*fps);const T=Date.now();
    for(let n=n0;n<n1;n++){
      const b64=await pg.evaluate(async t=>{await window.prepFrame(t);renderFrame(t);return document.getElementById('c').toDataURL('image/jpeg',0.93).slice(23);},n/fps);
      if(!ff.stdin.write(Buffer.from(b64,'base64')))await new Promise(r=>ff.stdin.once('drain',r));
      if(n%300===0)console.log(out,n,((Date.now()-T)/1000).toFixed(0)+'s');
    }
    ff.stdin.end();await new Promise(r=>ff.on('close',r));
  }
  await b.close();srv.close();
})();
