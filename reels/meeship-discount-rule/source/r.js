const {chromium}=require('playwright');const [,,m,a,b]=process.argv;(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PE',e.message));await p.goto('file:///tmp/reel/index.html');
await p.evaluate(async()=>{await document.fonts.ready;window.K=[];for(const f of ['k1.png','tag.png','cust.png','note.png','guide.png','gz-6.png']){const i=new Image();i.src=f;await i.decode();K.push(i)}});
if(m=='st'){for(const t of a.split(',')){await p.evaluate(async t=>{seek(+t);await Promise.all([...document.images].map(i=>i.decode()))},t);await p.screenshot({path:`st/${t.padStart(5,'0')}.jpg`,type:'jpeg',quality:70})}}
else for(let n=+a;n<+b;n++){await p.evaluate(async t=>{seek(t);await Promise.all([...document.images].map(i=>i.decode()))},n/30);await p.screenshot({path:`fr/${String(n).padStart(4,'0')}.jpg`,type:'jpeg',quality:95})}
await br.close()})()
