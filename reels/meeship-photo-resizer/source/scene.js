// "A ya B?" guessing game. One pure function of time: frame(t) returns a JPEG. No timers.
const W=1080,H=1920,O=document.getElementById('o'),X=O.getContext('2d'),TL=await(await fetch('tl.json')).json();
const img=u=>new Promise((r,e)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>e(u);i.src=u});
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
await Promise.all(['900 90px Poppins','700 40px Poppins'].map(f=>document.fonts.load(f,'A₹')));
const [std,z90,res,s0,s1]=await Promise.all(['img/std.jpg','img/z90.jpg','img/res.png','raw/s0.png','raw/s1.png'].map(img));
const tw=await Promise.all([...Array(16).keys()].map(m=>img(`raw/t_w${m}.png`)));
const g96=[];for(const s of[1000,1200,1500])for(const k of['w','e'])for(let m=0;m<16;m++)g96.push(img(`img/g_${s}_${k}_${String(m).padStart(2,'0')}.jpg`));
const hash=n=>{const x=Math.sin(n*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const G96=(await Promise.all(g96)).map((im,i)=>({im,k:hash(i)})).sort((a,b)=>a.k-b.k).map(o=>o.im);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,p)=>a+(b-a)*p,ease=p=>1-Math.pow(1-cl(p),3),io=p=>{p=cl(p);return p*p*(3-2*p)};
const at=(n,s=0)=>TL[n][0]+s;
const back=p=>{p=cl(p);const c=1.9;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const pop=(t,a,d=.22)=>t<a?0:back((t-a)/d);
const hit=(t,a,k=14)=>t<a?0:Math.exp(-(t-a)*k);
// cues
const C={a:at('m1',2.14),b:at('m1',2.86),bub:at('w1',.05),c3:at('w1',.55),c2:at('w1',.98),c1:at('w1',1.41),rev:at('a1'),bor:at('a1',.62),p73:at('a1',1.60),p59:at('a1',2.42),bub2:at('w2',.02),run:at('b1',.18),tool:at('c1',-.02),up:at('c1',.86),size:at('c1',1.24),tap:at('c1',1.50),bord:at('c1',1.80),grid:at('d1',-.02),n96:at('d1',.64),free:at('d1',1.52),tryy:at('d2',-.02),win:at('d2',1.22),link:at('m8',-.02),type:at('m8',.62),END:TL.END};
window.meta=C;
const BL='#1f4bff',OR='#ff4d12',YE='#ffd91a',GR='#0fae5b',PK='#ff2f7e',VI='#6a1cff';
let g=X; // current target
const rays=(c1,c2,cx,cy,t)=>{g.fillStyle=c1;g.fillRect(0,0,W,H);g.save();g.translate(cx,cy);g.rotate(t*.22);g.fillStyle=c2;for(let i=0;i<12;i++){g.beginPath();g.moveTo(0,0);const a=i*Math.PI/6;g.lineTo(2400*Math.cos(a),2400*Math.sin(a));g.lineTo(2400*Math.cos(a+.26),2400*Math.sin(a+.26));g.fill()}g.restore()};
const words=(s,x,y,z,o={})=>{ // *yellow* parts, thick outline, one line, shrinks to fit
 const{k=1,max=860,rot=0,hi=YE,al='center',base='#fff'}=o;if(k<=0)return;let parts=s.split('*');g.save();g.font=`900 ${z}px Poppins`;const P=parts.join('');let w=g.measureText(P).width;if(w>max){z*=max/w;g.font=`900 ${z}px Poppins`;w=g.measureText(P).width}
 g.translate(x,y);g.rotate(rot);g.scale(k,k);g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';let cx=al==='center'?-w/2:0;const xs=parts.map(p=>{const r=cx;cx+=g.measureText(p).width;return r});
 g.lineWidth=z*.30;g.strokeStyle='#0b0b12';parts.forEach((p,i)=>g.strokeText(p,xs[i],z*.07));parts.forEach((p,i)=>g.strokeText(p,xs[i],0));parts.forEach((p,i)=>{g.fillStyle=i%2?hi:base;g.fillText(p,xs[i],0)});g.restore()};
const pill=(s,x,y,z,bg,fg='#fff',k=1,rot=0)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.font=`900 ${z}px Poppins`;const w=g.measureText(s).width+z*1.0,h=z*1.55;g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=26;g.shadowOffsetY=10;g.fillStyle=bg;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h*.32);g.fill();g.shadowColor='transparent';g.lineWidth=7;g.strokeStyle='#fff';g.stroke();g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,z*.07);g.restore()};
const note=(s,y,a=1)=>{if(a<=0)return;g.save();g.globalAlpha*=a;g.font='700 34px Poppins';const w=g.measureText(s).width+52;g.fillStyle='rgba(8,8,14,.82)';g.beginPath();g.roundRect(W/2-w/2,y-32,w,64,32);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(s,W/2,y+2);g.restore()};
const bubble=(s,x,y,z,k,rot=0,tail=-1)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.font=`900 ${z}px Poppins`;const w=g.measureText(s).width+90,h=z*1.9;g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=34;g.shadowOffsetY=12;g.fillStyle=PK;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h/2);g.moveTo(tail*w*.28,h*.40);g.lineTo(tail*w*.40,h*.86);g.lineTo(tail*w*.12,h*.44);g.fill();g.shadowColor='transparent';g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,z*.07);g.restore()};
const card=(im,x,y,s,rot=0,k=1,o={})=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=50;g.shadowOffsetY=22;g.fillStyle='#fff';const b=o.b??16;g.beginPath();g.roundRect(-s/2-b,-s/2-b,s+2*b,s+2*b,26);g.fill();g.shadowColor='transparent';g.save();g.beginPath();g.roundRect(-s/2,-s/2,s,s,12);g.clip();g.drawImage(im,-s/2,-s/2,s,s);g.restore();if(o.edge){g.lineWidth=4;g.strokeStyle=o.edge;g.beginPath();g.roundRect(-s/2,-s/2,s,s,12);g.stroke()}g.restore()};
const ring=(t,x,y,r)=>{const n=t>=C.c1?1:t>=C.c2?2:t>=C.c3?3:0;const a=[0,C.c1,C.c2,C.c3][n]||0,p=n?cl((t-a)/.43):0,k=n?1+.45*hit(t,a):1;g.save();g.translate(x,y);g.scale(k,k);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=30;g.fillStyle='#0b0b12';g.beginPath();g.arc(0,0,r,0,7);g.fill();g.shadowColor='transparent';g.lineWidth=16;g.strokeStyle='#fff';g.beginPath();g.arc(0,0,r-4,0,7);g.stroke();if(n){g.strokeStyle=YE;g.beginPath();g.arc(0,0,r-4,-Math.PI/2,-Math.PI/2+6.283*(1-p));g.stroke()}g.fillStyle=YE;g.font=`900 ${r*1.15}px Poppins`;g.textAlign='center';g.textBaseline='middle';g.fillText(n||'?',0,r*.09);g.restore()};
const S=500,AY=600,BY=1168; // the two photos
function split(t){g.save();rays(BL,'#3a63ff',W*.5,AY,t);g.beginPath();g.moveTo(0,905);g.lineTo(W,863);g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.clip();rays(OR,'#ff6a33',W*.5,BY,-t);g.restore();g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.moveTo(-9,905);g.lineTo(W+9,863);g.stroke()}
function quiz(t,loop=0){split(t);const ka=1+.10*hit(t,C.a,9),kb=1+.10*hit(t,C.b,9),w=Math.sin(t*5)*.008,en=loop?0:hit(t,-.03,16);
 card(std,W/2-10,AY-en*60,S,-.022+w,ka+en*.12);card(z90,W/2-10,BY+en*60,S,.022-w,kb+en*.12);
 pill('A',150,AY-190,104,BL,'#fff',1+.5*hit(t,C.a,9),-.08);pill('B',150,BY-190,104,OR,'#fff',1+.5*hit(t,C.b,9),-.08);
 const q=1+.05*Math.sin(t*13)+(loop?0:.35*hit(t,at('m1',1.40),8));pill('₹ ?',852,AY+178,72,'#0b0b12',YE,q,.06);pill('₹ ?',852,BY+178,72,'#0b0b12',YE,loop?2-q:q,.06)}
function sQuiz(t){const e=(a,b)=>io((t-a)/.16)*(1-io((t-b)/.16)),za=e(C.a-.05,C.b-.08),zb=e(C.b-.05,C.b+.42),zc=.05*io((t-C.c3)/1.2),z=1+.02*t/3+.09*(za+zb)+zc,cy=za>zb?AY:zb>0?BY:886;
 g.save();g.translate(330,cy);g.scale(z,z);g.translate(-330,-cy);quiz(t);g.restore();words('*SASTI* SHIPPING KISKI?',W/2,262,100,{k:1+.10*hit(t,-.02,10)+.09*hit(t,at('m1',1.04),9),max:790});if(t<C.bub)ring(t,W/2,886,64);
 if(t>=C.bub){ring(t,W/2,886,t<C.c3?64:120);bubble('Dono SAME toh hain!',W/2-20,1500,62,pop(t,C.bub),-.03)}}
function sDiff(t){const lit=t>=C.p59;rays(lit?GR:OR,lit?'#25c46f':'#ff6a33',W/2,900,t);
 const d=t-C.rev,sh=io((t-C.bor)/.30),y=lerp(850,790,sh),s=lerp(700,640,sh);
 // B, with A's size drawn as an outline so the border is easy to see
 const back73=0;card(z90,W/2,y,s,0,1+.35*Math.exp(-d*13)+.02*Math.sin(t*3));
 if(sh>0){g.save();g.translate(W/2,y);g.globalAlpha=sh;const i=s*.45,o=s*.5;g.fillStyle='rgba(255,47,126,.30)';g.beginPath();g.rect(-o,-o,2*o,2*o);g.rect(-i,-i,2*i,2*i);g.fill('evenodd');g.strokeStyle=PK;g.lineWidth=7;g.setLineDash([22,14]);g.lineDashOffset=-t*60;g.strokeRect(-i,-i,2*i,2*i);g.setLineDash([]);
  const p=.5+.5*Math.sin(t*14);for(const[ax,ay]of[[0,-1],[0,1],[-1,0],[1,0]]){const r=o+58+p*14;g.save();g.translate(ax*r,ay*r);g.rotate(Math.atan2(-ay,-ax));g.fillStyle='#fff';g.strokeStyle='#0b0b12';g.lineWidth=8;g.beginPath();g.moveTo(34,0);g.lineTo(-14,-32);g.lineTo(-14,32);g.closePath();g.stroke();g.fill();g.restore()}g.restore()}
 if(t<C.bor+.02)words('*B!*',W/2,330,230,{k:1+.7*Math.exp(-d*13)});else words('SIRF *BORDER* ALAG',W/2,300,98,{k:pop(t,C.bor,.18)});
 if(t>=C.p73){const m=io((t-C.p59+.04)/.16),k=pop(t,C.p73,.18);const x=lerp(W/2,300,m);pill('A  ₹73',x,1338,lerp(110,74,m),'#0b0b12','#fff',k,-.03*m);if(t>=C.p59){g.save();g.strokeStyle='#ff2a2a';g.lineWidth=16;g.lineCap='round';g.beginPath();const q=ease((t-C.p59)/.14);g.moveTo(160,1375);g.lineTo(160+280*q,1375-74*q);g.stroke();g.restore();pill('B  ₹59',700,1338,112,GR,'#fff',pop(t,C.p59,.2)*(1+.05*Math.sin(t*11)),.02)}note('hamara 1 real example · har photo alag',1470,ease((t-C.p73)/.15))}
 if(t>=C.bub2)bubble('Sirf BORDER se?!',W/2+30,455,70,pop(t,C.bub2,.18),.03)}
// the real results screen: pan from the Rs 73 photo to the others
function sRun(t){rays(VI,'#7c3aff',W/2,900,t);const d=t-C.run,L=at('b1',2.24)-C.run,p=io(d/(L*.92));
 const z=lerp(1.72,1.18,p)*(1+.25*Math.exp(-d*12)),fx=lerp(1020,500,p),fy=lerp(1042,840,p);
 g.save();g.translate(W/2,900);g.rotate(lerp(-.05,.03,p));g.scale(z,z);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=60;g.fillStyle='#fff';g.beginPath();g.roundRect(20-fx,430-fy,2012,850,40);g.fill();g.shadowColor='transparent';g.drawImage(res,20,430,2012,840,20-fx,430-fy,2012,840);
 const ci=(x,y,a,c)=>{const k=ease((t-a)/.2);if(k<=0)return;g.strokeStyle=c;g.lineWidth=11;g.lineCap='round';g.beginPath();g.ellipse(x-fx,y-fy,78,40,-.05,-2,-2+6.6*k);g.stroke()};
 ci(894,1187,C.run+.10,'#ff2a2a');ci(508,806,C.run+.75,PK);ci(124,806,C.run+1.05,PK);g.restore();
 words('HAR PHOTO',W/2,270,112,{k:pop(t,C.run+.35,.18)});words('*ALAG RATE*',W/2,390,128,{k:pop(t,at('b1',1.24),.18)});note('MeeShip par 1 jutti ka real run',1440,ease(d/.2))}
const crop=(im,cy,ch,y,k,o={})=>{ // a strip of the real page, 360 css px wide at 3x, drawn as a card
 if(k<=0)return;const cx=o.cx??16,cw=o.cw??328,w=o.w??920,h=w*ch/cw;g.save();g.translate(W/2+(o.dx||0),y);g.scale(k,k);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=46;g.shadowOffsetY=18;g.fillStyle='#fff';g.beginPath();g.roundRect(-w/2-14,-h/2-14,w+28,h+28,34);g.fill();g.shadowColor='transparent';g.beginPath();g.roundRect(-w/2,-h/2,w,h,24);g.clip();g.drawImage(im,cx*3,cy*3,cw*3,ch*3,-w/2,-h/2,w,h);g.restore()};
const finger=(x,y,p)=>{g.save();g.translate(x,y);g.fillStyle='rgba(20,20,30,.28)';g.beginPath();g.arc(0,0,54,0,7);g.fill();g.lineWidth=7;g.strokeStyle='#fff';g.stroke();if(p>0&&p<1){g.globalAlpha=1-p;g.lineWidth=12;g.strokeStyle=YE;g.beginPath();g.arc(0,0,54+p*110,0,7);g.stroke()}g.restore()};
function sTool(t){rays('#0aa6c9','#23bbdc',W/2,800,t);const d=t-C.tool,step=t>=C.bord?3:t>=C.size?2:1;
 const m=t<C.bord?0:Math.min(15,Math.round(15*(.5-.5*Math.cos(cl((t-C.bord-.02)/.62)*Math.PI*1.45))));
 const im=t<C.up+.18?null:step===1||t<C.tap?s1:tw[m];
 const ST={1:C.up-.06,2:C.size,3:C.bord},T={1:'*1.* PHOTO DAALO',2:'*2.* SIZE BADLO',3:'*3.* BORDER BADLO'};
 if(t<C.up-.06)words('*FREE* TOOL KHOLO',W/2,275,110,{k:1+.5*Math.exp(-d*12)});else words(T[step],W/2,290,104,{k:pop(t,ST[step],.16)});
 // result photo
 if(im)crop(im,969-151,302,770,1+.10*hit(t,C.up+.18,12)+.05*hit(t,C.tap,12),{cx:29,cw:302,w:690});else crop(s0,316,412,880,1+.3*Math.exp(-d*12),{w:820});
 const y=1310,ks=1+.22*hit(t,ST[step],13);
 if(step===1){if(im)crop(s1,301,136,y+10,.9*ks);const px=lerp(860,560,io(d/.7)),py=lerp(1500,im?1330:560,io(d/.7));if(t<C.up+.34)finger(im?560:px,im?1330:lerp(1500,500,io(d/.8)),(t-C.up)/.3)}
 if(step===2){crop(t<C.tap?s1:tw[0],468,104,y,ks);const p=io((t-C.size)/.24);finger(lerp(800,540,p),lerp(1480,1322,p),(t-C.tap)/.3)}
 if(step===3){crop(tw[m],680,48,y,ks);finger(W/2+((37+(286-16)*m/15+8)-180)*920/328,1310+((714-704)*920/328),0)}}
function sGrid(t){rays('#0b0b12','#16162a',W/2,1000,t);const d=t-C.grid,cw=128,n=8,rows=12;const zo=lerp(1.9,1,ease(d/.75))*(1+.02*d);
 g.save();g.translate(W/2,1090);g.scale(zo,zo);g.rotate(-.03+.02*d);for(let i=0;i<96;i++){const c=i%n,r=Math.floor(i/n),x=(c-3.5)*cw,y=(r-5.5)*cw,a=.02+Math.hypot(c-3.5,(r-5.5)*.8)*.075,k=pop(d,a,.2);if(k<=0)continue;g.save();g.translate(x,y);g.scale(k,k);g.fillStyle='#fff';g.fillRect(-59,-59,118,118);g.drawImage(G96[i],-57,-57,114,114);g.restore()}g.restore();
 const v=Math.round(lerp(1,96,ease(d/(C.n96-C.grid+.12))));g.save();const gr=g.createLinearGradient(0,180,0,560);gr.addColorStop(0,'rgba(11,11,18,.92)');gr.addColorStop(.7,'rgba(11,11,18,.75)');gr.addColorStop(1,'rgba(11,11,18,0)');g.fillStyle=gr;g.fillRect(0,0,W,560);g.restore();
 words('1 PHOTO',W/2,250,88,{});words(`*${v}* VERSION`,W/2,378,150,{k:1+.25*hit(t,C.n96+.05,10)});if(t>=C.free)pill('FREE!',W/2,1010,170,GR,'#fff',pop(t,C.free,.18),-.08)}
const TR=[5,22,47,70,88];
function sTry(t){const won=t>=C.win;rays(won?GR:PK,won?'#25c46f':'#ff5a98',W/2,860,t);const d=t-C.tryy,st=(C.win-C.tryy)/4,i=Math.min(4,Math.floor(d/st)),p=cl((d-i*st)/st);
 words('MEESHO PE *TRY* KARO',W/2,270,92,{k:won?0:1+.3*Math.exp(-d*12)});if(won){words('*SABSE SASTA?*',W/2,262,112,{k:pop(t,C.win,.18)});words('WAHI LAGAO!',W/2,1378,124,{k:pop(t,at('d2',1.64),.18)})}
 if(!won){for(let k=2;k>=1;k--)if(i+k<5)card(G96[TR[i+k]],W/2,800-k*26+26*ease(p*2)*1,620-k*46,0,1);const f=cl((p-.42)/.58),q=f*f;card(G96[TR[i]],W/2+q*1100*(i%2?-1:1),800-q*120,620,q*.6*(i%2?-1:1),1);
  if(q<.6){pill('₹ ?',W/2+q*1100*(i%2?-1:1)+190,1130,82,'#0b0b12',YE,pop(p,0,.2),.05)}}
 else{const u=t-C.win;card(G96[TR[4]],W/2,800,640,0,1+.25*Math.exp(-u*12)+.015*Math.sin(t*9),{edge:null});g.save();g.translate(W/2+270,540);const k=pop(t,C.win+.04,.2);g.scale(k,k);g.fillStyle=GR;g.beginPath();g.arc(0,0,92,0,7);g.fill();g.lineWidth=12;g.strokeStyle='#fff';g.stroke();g.lineWidth=24;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(-40,4);g.lineTo(-10,36);g.lineTo(44,-30);g.stroke();g.restore();note('farak kabhi milta hai, kabhi nahi',1480,ease((u-.2)/.2))}}
function sLink(t){quiz(t,1);const d=t-C.link,k=pop(t,C.link,.2);words('*LINK* CHAHIYE?',W/2,262,104,{k:1+.3*Math.exp(-d*12)});
 const n=cl(Math.floor((t-C.type)/.10)+1,0,4),out=1-ease((t-(C.END-.16))/.14);g.save();g.translate(W/2,884);g.scale(k*out,k*out);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=44;g.fillStyle='#fff';g.beginPath();g.roundRect(-400,-92,800,184,92);g.fill();g.shadowColor='transparent';g.textBaseline='middle';g.textAlign='left';g.fillStyle=n?'#1E3A8A':'#9aa3b2';g.font=n?'900 112px Poppins':'700 54px Poppins';g.fillText(n?'LINK'.slice(0,n):'Comment karo...',-330,8);g.fillStyle='#1E3A8A';g.beginPath();g.arc(300,0,62+8*hit(t,C.type+.4,9),0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(276,-28);g.lineTo(334,0);g.lineTo(276,28);g.lineTo(288,0);g.fill();g.restore()}
const SC=[[0,sQuiz],[C.rev,sDiff,'zoom'],[C.run,sRun,'up'],[C.tool,sTool,'left'],[C.grid,sGrid,'zoom'],[C.tryy,sTry,'spin'],[C.link,sLink,'down']];
const [ca,ga]=mk(W,H),[cb,gb]=mk(W,H),[cs,gs]=mk(W,H);
const TD=.26; // whole transition, centred just before the cue so the new scene lands on the word
const drawS=(ctx,f,t)=>{const o=g;g=ctx;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;f(t);g=o};
function one(t,ctx){let i=SC.length-1;while(i>0&&t<SC[i][0]-TD*.5)i--;const s=SC[i],p=i?(t-(s[0]-TD*.5))/TD:1;ctx.setTransform(1,0,0,1,0,0);
 const sk=hit(t,C.rev,9)*22+hit(t,C.p59,10)*20+hit(t,C.n96+.05,10)*12+hit(t,C.win,10)*18+hit(t,C.a,12)*6+hit(t,C.b,12)*6,dx=Math.sin(t*91)*sk,dy=Math.cos(t*83)*sk;const zz=1.012+.01*Math.sin(t*1.7)+sk/900;
 if(p>=1){drawS(gs,s[1],t);ctx.setTransform(zz,0,0,zz,W/2*(1-zz)+dx,H/2*(1-zz)+dy);ctx.drawImage(cs,0,0);return}
 drawS(ga,SC[i-1][1],Math.min(t,s[0]));drawS(gb,s[1],Math.max(t,s[0]));const e=io(p),k=s[2];
 if(k==='zoom'){const a=p<.5;const z=a?1+e*3.2:lerp(2.2,1,ease((p-.5)*2));ctx.setTransform(z,0,0,z,W/2*(1-z),900*(1-z));ctx.drawImage(a?ca:cb,0,0);ctx.setTransform(1,0,0,1,0,0);const f=1-Math.abs(p-.5)*4;if(f>0){ctx.fillStyle=`rgba(255,255,255,${f*.55})`;ctx.fillRect(0,0,W,H)}}
 else if(k==='spin'){const a=p<.5,z=a?1+e*1.6:lerp(1.8,1,ease((p-.5)*2)),r=a?e*1.1:-(1-ease((p-.5)*2))*.9;ctx.translate(W/2,H/2);ctx.rotate(r);ctx.scale(z*1.02,z*1.02);ctx.translate(-W/2,-H/2);ctx.drawImage(a?ca:cb,0,0)}
 else{const v={up:[0,-1],down:[0,1],left:[-1,0]}[k];ctx.drawImage(ca,v[0]*W*e,v[1]*H*e);ctx.drawImage(cb,v[0]*W*(e-1),v[1]*H*(e-1))}}
const [gn,gng]=mk(270,480);{const d=gng.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){const v=hash(i*.37)*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=7}gng.putImageData(d,0,0)}
const [c1,x1]=mk(W,H);
window.frame=(t,blur)=>{let fast=SC.some(([a],i)=>i&&Math.abs(t-a)<TD*.55)||[C.rev,C.p59,C.win].some(a=>t>=a&&t<a+.12)||(t>=C.tryy&&t<C.win);const n=blur?(fast?6:2):1;
 for(let j=0;j<n;j++){const u=Math.max(0,t+(n>1?(j/n-.5)*(1/42):0));x1.globalAlpha=1;one(u,x1);x1.setTransform(1,0,0,1,0,0);X.globalAlpha=1/(j+1);X.drawImage(c1,0,0)}
 X.globalAlpha=1;X.save();const o=(Math.floor(t*30)*53)%160;X.drawImage(gn,-o,-o,W+320,H+320);X.restore();return O.toDataURL('image/jpeg',.94)};
window.ready=true;
