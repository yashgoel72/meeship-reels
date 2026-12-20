const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
(async()=>{
 const TL=JSON.parse(fs.readFileSync('timeline.json'));
 const mode=process.argv[2]||'stills'; const fps=30;
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 await p.addInitScript(`window.__TL=${JSON.stringify(TL)}`);
 await p.goto('file://'+process.cwd()+'/reel.html');await p.waitForFunction(()=>window.__ready);await p.evaluate(()=>document.fonts.ready);
 p.on('console',m=>console.log('PAGE',m.text())); p.on('pageerror',e=>console.log('ERR',e.message));
 if(mode==='stills'){const ts=process.argv.slice(3).map(Number);
   for(const t of ts){await p.evaluate(t=>setTime(t),t);await p.screenshot({path:`still_${t}.jpg`,type:'jpeg',quality:80});}
 } else {
   const n=Math.ceil(TL.total*fps);
   const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-i','vo_full.wav','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','out.mp4'],{stdio:['pipe','inherit','inherit']});
   for(let i=0;i<n;i++){await p.evaluate(t=>setTime(t),i/fps);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(i%300==0)console.log('frame',i,'/',n);}
   ff.stdin.end();await new Promise(r=>ff.on('close',r));
 }
 await b.close();})();
