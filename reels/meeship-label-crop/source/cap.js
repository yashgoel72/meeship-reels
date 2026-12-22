const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,acceptDownloads:true});const p=await c.newPage();
await p.goto('https://www.meeship.in/tools/meesho-label-crop',{waitUntil:'load',timeout:60000});await p.waitForTimeout(3000);
await p.addStyleTag({content:'*{caret-color:transparent!important}'});const hb=()=>p.evaluate(()=>{for(const e of document.querySelectorAll('body *')){const s=getComputedStyle(e);if(s.position==='fixed'&&e.getBoundingClientRect().width<120)e.style.visibility='hidden'}});await hb();await p.screenshot({path:'tex/full0.png',fullPage:true});
await p.setInputFiles('input[type=file]','sample-100-orders.pdf');await p.waitForTimeout(1200);await hb();await p.screenshot({path:'tex/full1.png',fullPage:true});
await p.getByText('A4 (4-up)').first().click();await p.waitForTimeout(500);await hb();await p.screenshot({path:'tex/full2.png',fullPage:true});
const bt=p.getByRole('button',{name:/crop labels/i}).first();await bt.click();
await p.getByText(/Download cropped PDF/i).first().waitFor({timeout:90000});await p.waitForTimeout(9000);await hb();await p.screenshot({path:'tex/full3.png',fullPage:true});
const g=async(re,f)=>{const[d]=await Promise.all([p.waitForEvent('download',{timeout:60000}),p.getByText(re).first().click()]);await d.saveAs(f);console.log(f,d.suggestedFilename());await p.waitForTimeout(6000)};
await g(/Download cropped PDF/i,'labels.pdf');await hb();await p.screenshot({path:'tex/full4.png',fullPage:true});
await g(/Download invoices too/i,'invoices.pdf');await hb();await p.screenshot({path:'tex/full5.png',fullPage:true});
console.log(JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('button,h2,h3,p')].map(e=>[e.innerText.slice(0,40),Math.round(e.getBoundingClientRect().top*2+scrollY*2),Math.round(e.getBoundingClientRect().height*2)]).filter(x=>/^(Crop labels|Crop again|Download|Preview|Result)/i.test(x[0])))));await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
