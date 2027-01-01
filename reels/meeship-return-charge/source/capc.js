const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:432,height:600},deviceScaleFactor:2.5,isMobile:true,hasTouch:true});const p=await c.newPage();
await p.goto('http://localhost:5199/tools/meesho-profit-calculator',{waitUntil:'load'});await p.locator('#selling-price').waitFor({timeout:60000});await p.waitForTimeout(2500);
await p.addStyleTag({content:'*{caret-color:transparent!important;scroll-behavior:auto!important}'});
await p.evaluate(()=>{for(const e of document.querySelectorAll('button'))if(e.innerText.trim()=='💬')e.style.visibility='hidden';for(const e of document.querySelectorAll('body *')){if(getComputedStyle(e).position==='fixed'||getComputedStyle(e).position==='sticky')e.style.display='none'}});
const F=async o=>{for(const k in o)await p.fill('#'+k,String(o[k]));await p.evaluate(()=>document.activeElement.blur());await p.waitForTimeout(400)};
await F({'selling-price':420,'product-cost':270,'shipping-charge':0,'return-rate':0,'return-shipping':157,packaging:10,'gst-rate':5,'other-costs':0,'orders-per-day':10});
const S=async n=>{await p.screenshot({path:'img/'+n+'.png',fullPage:true,clip:{x:0,y:0,width:432,height:2000}});console.log(n,await p.evaluate(()=>document.body.innerText.match(/Profit per delivered order[\s\S]{0,60}/)?.[0]))};
await S('c0');await F({'return-rate':20});await S('c1');await p.screenshot({path:'/tmp/cfull.jpg',type:'jpeg',quality:60,fullPage:true,clip:{x:0,y:0,width:432,height:2000},scale:'css'});
console.log(await p.evaluate(()=>['return-rate','return-shipping'].map(i=>{const r=document.getElementById(i).getBoundingClientRect();return [i,r.left,r.top+scrollY,r.width,r.height]})));
await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
