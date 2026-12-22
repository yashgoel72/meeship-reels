const {chromium}=require('playwright');const fs=require('fs'),http=require('http'),path=require('path');
(async()=>{const mode=process.argv[2];fs.mkdirSync(path.join(__dirname,'out/f'),{recursive:true});const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':{'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'}[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()=='error')console.log(m.text())});
await p.goto(`http://localhost:${srv.address().port}/index.html`);await p.waitForFunction(()=>window.ready,null,{timeout:110000});
const save=async(t,f,bl)=>fs.writeFileSync(f,Buffer.from((await p.evaluate(([t,b])=>frame(t,b),[t,bl])).split(',')[1],'base64'));
if(mode==='meta')console.log(JSON.stringify(await p.evaluate(()=>meta)));
if(mode==='s'){console.log(JSON.stringify(await p.evaluate(()=>meta)));for(const a of process.argv.slice(3)){const t0=Date.now();await save(+a,`out/s_${a}.jpg`,true);console.log(a,Date.now()-t0)}}
if(mode==='v'){const[ i0,i1]=process.argv.slice(3).map(Number);for(let i=i0;i<i1;i+=+(process.env.STEP||1)){const f=`out/f/${String(i).padStart(5,'0')}.jpg`;if(!fs.existsSync(f)||process.argv[5])await save(i/30,f,true)}}
await b.close();srv.close()})().catch(e=>{console.log(e);process.exit(1)})
