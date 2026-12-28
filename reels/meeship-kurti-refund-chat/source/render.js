const {chromium}=require('playwright'),fs=require('fs');const [m,a,b]=process.argv.slice(2);
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:720,height:1280},deviceScaleFactor:1.5});await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>ready);fs.mkdirSync('fr',{recursive:true});fs.mkdirSync('s',{recursive:true});
let last,lb;const go=async(f,o)=>{const h=await p.evaluate(f=>{seek(f);return document.getElementById('st').innerHTML+document.getElementById('base').style.cssText+document.getElementById('view').outerHTML+document.getElementById('dot').style.cssText},f);if(h!==last){lb=await p.screenshot({type:'jpeg',quality:95});last=h}fs.writeFileSync(o,lb)};
if(m=='s')for(const f of a.split(','))await go(+f,`s/${f.padStart(4,'0')}.jpg`);
else{const n=853,s=Math.floor(n*a/b),e=Math.floor(n*(+a+1)/b);for(let f=s;f<e;f++)await go(f,`fr/${String(f).padStart(4,'0')}.jpg`)}
await br.close()})()
