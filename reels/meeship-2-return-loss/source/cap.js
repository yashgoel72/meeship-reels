const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true});const p=await c.newPage();
await p.goto('https://meeship.in/tools/meesho-profit-calculator',{waitUntil:'load',timeout:60000});await p.waitForTimeout(3500);
await p.evaluate(()=>{for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);if(s.position==='fixed'&&e.getBoundingClientRect().width<120)e.style.visibility='hidden'}});
await p.addStyleTag({content:'*{caret-color:transparent!important;scroll-behavior:auto!important}'});
await p.evaluate(()=>window.scrollTo(0,document.querySelector('#return-rate').getBoundingClientRect().top+scrollY-330));
for(const [i,v] of [['selling-price',315],['product-cost',270],['shipping-charge',0],['packaging',0],['return-shipping',0],['return-rate',0]])await p.fill('#'+i,String(v));await p.evaluate(()=>document.activeElement.blur());
let n=0;const s=async()=>{await p.waitForTimeout(150);console.log(n,await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>getComputedStyle(e).position==='fixed').map(e=>e.innerText).join('|').replace(/\n/g,' ')));await p.screenshot({path:`tex/s${n++}.png`})};
await s();for(const v of ['2','20']){await p.fill('#return-rate',v);await s()}
for(const v of ['1','17','175']){await p.fill('#return-shipping',v);await s()}
await p.evaluate(()=>document.activeElement.blur());await s();
const y0=await p.evaluate(()=>scrollY);for(let k=1;k<=6;k++){await p.evaluate(y=>window.scrollTo(0,y),y0+k*95);await s()}
await b.close();console.log(n)})().catch(e=>{console.log(e.message);process.exit(1)})
