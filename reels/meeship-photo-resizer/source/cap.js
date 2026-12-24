// Records the live resizer: real screens for each step, and all 96 real outputs (3 sizes x 2 fills x 16 borders).
const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:360,height:780},deviceScaleFactor:3,isMobile:true,hasTouch:true});const p=await c.newPage();
await p.goto('https://www.meeship.in/tools/meesho-image-resizer',{waitUntil:'load',timeout:60000});await p.waitForTimeout(2500);
await p.addStyleTag({content:'nav.sticky{position:static!important}*{transition:none!important}'});
await p.evaluate(()=>{for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);if(s.position==='fixed')e.style.display='none'}});
const shot=n=>p.screenshot({path:`raw/${n}.png`,fullPage:true,clip:{x:0,y:0,width:360,height:1500}});
await shot('s0');await p.setInputFiles('input[type=file]','raw/jutti.jpg');await p.waitForSelector('text=Download JPG');await p.waitForTimeout(500);await shot('s1');
const pos=await p.evaluate(()=>{const r=e=>{const q=e.getBoundingClientRect();return[q.x+q.width/2,q.y+scrollY+q.height/2,q.width,q.height]};const bt=[...document.querySelectorAll('button')];const f=t=>r(bt.find(x=>x.innerText.trim().startsWith(t)));return{up:r(document.querySelector('[role=button]')),s1500:f('1500'),s1200:f('1200'),white:f('White'),edge:f('Match'),m:r(document.querySelector('#margin')),dl:f('Download'),img:r(document.querySelector('img[alt*=resized]'))}});
fs.writeFileSync('raw/pos.json',JSON.stringify(pos));console.log(pos);
const set=async(s,bg,m)=>{const was=await p.evaluate(()=>document.querySelector('img[alt*=resized]')?.src);const key=s+bg+m;await p.click(`button:has-text("${s} × ${s}")`);await p.click(`button:has-text("${bg}")`);await p.fill('#margin',String(m));
 let last='';for(let k=0;k<40;k++){await p.waitForTimeout(90);const u=await p.evaluate(()=>{const i=document.querySelector('img[alt*=resized]');return i&&i.complete?i.src:''});if(u&&u===last&&(u!==was||k>25))break;last=u}};
fs.mkdirSync('raw/o',{recursive:true});const H=new Set();let n=0;
for(const s of[1000,1200,1500])for(const[bg,k]of[['White','w'],['Match photo background','e']])for(let m=0;m<16;m++){await set(s,bg,m);
 if((s===1200))await shot(`t_${k}${m}`);
 const d=await p.evaluate(async()=>{const r=await fetch(document.querySelector('img[alt*=resized]').src);const u=new Uint8Array(await r.arrayBuffer());let x='';for(let i=0;i<u.length;i+=32768)x+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(x)});
 fs.writeFileSync(`raw/o/${s}_${k}_${String(m).padStart(2,0)}.jpg`,Buffer.from(d,'base64'));H.add(require('crypto').createHash('md5').update(d).digest('hex'));n++}
console.log('outputs',n,'different files',H.size);await b.close()})().catch(e=>{console.log(e);process.exit(1)})
