/* ---------- cues ---------- */
const sw=at('m1',.72),c1=at('w1',-.06),c2=at('m2',-.06),t30=at('m2',.96),c3=at('m3',-.06),t175=at('m3',1.60),c4=at('m4',-.06),aT=[0,1,2,3,4,5].map(i=>at('m4',.20)+i*(end('m4')+.06-at('m4',.20))/5),saf=aT[5],c5=at('w2',-.06),c6=at('m5',-.04),five=at('m5',.24),c8=at('m6',-.08),tapS=at('m6',1.36),c9=at('m7',-.04),hlS=at('m7',.32),c12=at('m8',-.10),ty=at('m8',1.58),fin=TL.END,c13=fin-.34;
//==//
/* ---------- station A: six packed orders and one return ---------- */
const A0=new THREE.Group();sc.add(A0);const PS=1.75,PT=BH*PS,RS=2.6,RT=BH*RS,RZ=1.45;
const PP=[0,1,2,3,4,5].map(i=>[(i%3-1)*1.45,-1.95+Math.floor(i/3)*1.3,(hash(i+3)-.5)*.16]);
const parc=PP.map(([x,z,r])=>{const m=box(A0);m.scale.setScalar(PS);m.position.set(x,PT/2,z);m.rotation.y=r;return m});
const chipC=(a,bg)=>{const[c,g]=mk(520,280);g.fillStyle=bg;g.strokeStyle='#fff';g.lineWidth=14;g.beginPath();g.roundRect(10,10,500,260,70);g.fill();g.stroke();g.fillStyle='#fff';g.font='900 170px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText(a,260,150);return ctex(c)};
const cG=chipC('+₹30','#0fa958'),cX=chipC('₹0','#6b6f7a');
const chip=PP.map(([x,z,r])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.54),new THREE.MeshBasicMaterial({map:cG,transparent:true,toneMapped:false}));m.rotation.set(-Math.PI/2,0,r);m.position.set(x,PT+.015,z);m.renderOrder=4;A0.add(m);return m});
const ret=box(A0);ret.scale.setScalar(RS);const wap=stampM(A0,'WAPAS','#d40f1f',1.5);
const tagC=(()=>{const[c,g]=mk(1100,620);g.fillStyle='#ffe94d';g.fillRect(0,0,1100,620);g.textAlign='center';g.fillStyle='#1a1a1e';g.font='900 96px Poppins';g.fillText('RETURN SHIPPING',550,130);g.fillStyle='#c5101a';g.font='900 330px Poppins';g.fillText('−₹175',550,460);g.fillStyle='#1a1a1e';g.font='700 62px Poppins';g.fillText('kareeb · sellers ka bataya rate',550,575);return c})();
const tag=paper(tagC,2.0,1.13);A0.add(tag);
const fly=[...Array(18)].map(()=>{const m=new THREE.Mesh(coinG,[cM,cF,cF]);m.castShadow=true;A0.add(m);return m});
const cF5=(()=>{const[c,g]=mk(256,256);g.fillStyle='#e7b93c';g.fillRect(0,0,256,256);g.strokeStyle='#9a6d12';g.lineWidth=10;g.beginPath();g.arc(128,128,110,0,7);g.stroke();g.fillStyle='#7a520a';g.font='900 124px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText('₹5',128,138);return new THREE.MeshStandardMaterial({map:ctex(c),metalness:.75,roughness:.34})})();const c5m=new THREE.Mesh(coinG,[cM,cF5,cF5]);c5m.castShadow=true;c5m.scale.setScalar(2.3);A0.add(c5m);
//==//
const tape=await seq('tape',90);
function calc(k,tp,hl=0){const key=['k',k,tp?.toFixed(2),hl.toFixed(2)].join();if(key===skey)return;skey=key;const g=sg2;g.save();g.clearRect(0,0,780,SH);g.beginPath();g.roundRect(0,0,780,SH,66);g.clip();g.fillStyle='#fff';g.fillRect(0,0,780,SH);
 g.drawImage(T01[k],0,105,780,1323);g.fillStyle='#111';g.font='700 28px Poppins';g.textAlign='left';g.fillText('9:41',50,62);g.fillStyle='#000';g.beginPath();g.roundRect(300,22,180,40,20);g.fill();
 if(tp!=null&&tp<1){g.fillStyle=`rgba(230,20,50,${.6*(1-tp)})`;g.beginPath();g.arc(400,498,46+70*out(tp),0,7);g.fill()}
 if(hl>0){g.strokeStyle=k?'#e01020':'#0b9a55';g.lineWidth=12;g.beginPath();const w=(1-hl)*60;g.roundRect((k?540:536)-w,1322-w,(k?94:124)+w*2,96+w*2,30);g.stroke()}
 g.restore();st.needsUpdate=true}
/* ---------- camera ---------- */
const KA=[[-.6,1.2,9.4,9.2,0,.4,-.2,.06],[.34,.4,8.3,7.2,0,.4,-1.25,.0,out],[sw-.04,.2,8.1,7.0,0,.4,-1.25,-.01,lin],[sw+.14,.0,7.6,6.6,0,.4,-1.2,.02,out],[c1,-.1,7.4,6.4,0,.4,-1.2,.0,lin]];
const KM=[[c2-.05,.7,3.6,3.2,0,.7,-.7,.06],[c2+.28,.2,3.3,2.7,0,.7,-.65,.0,out],[t30-.03,.1,3.2,2.6,0,.7,-.65,.01,lin],[t30+.12,.05,2.8,2.2,0,.7,-.65,-.03,out],[c3-.02,0,2.7,2.1,0,.7,-.65,.0,lin],
 [c3+.24,.35,3.9,6.3,0,.55,1.9,.03,out],[t175-.03,.25,3.8,6.1,0,.55,1.9,.0,lin],[t175+.12,.1,3.3,5.7,0,.55,2.0,-.03,out],[c4-.02,0,3.2,5.6,0,.55,2.0,.0,lin],
 [c4+.26,0,8.9,7.9,0,.4,-.4,.0,out],[saf+.25,0,8.5,7.5,0,.4,-.35,.01,lin],
 [c5+.3,.4,7.9,8.9,0,.4,.2,.02,io],[five-.03,.3,7.7,8.7,0,.4,.3,.0,lin],[five+.12,.8,5.7,8.2,.8,.3,1.5,-.03,out],[c8,.8,5.4,7.9,.8,.3,1.5,.0,lin]];
const KT=[[c8-.1,FX-1.4,6.8,4.4,FX,.6,0,.24],[c8+.3,FX-.2,5.9,4.8,FX,.9,.40,.03,out],[tapS-.04,FX,5.7,4.7,FX,.9,.42,.0,lin],[tapS+.14,FX+.05,5.0,4.3,FX,.9,.55,-.03,out],[c9,FX+.05,4.9,4.2,FX,.9,.55,.0,lin],[hlS-.03,FX,4.9,4.2,FX,.9,.6,.0,lin],[hlS+.14,FX+.1,4.3,5.1,FX+.1,.9,1.8,.03,out],[c12,FX+.1,4.1,5.0,FX+.1,.9,1.8,.0,lin]];
const KF=[[c12-.1,FX+1.7,5.2,5.6,FX,1.2,-.1,-.2],[c12+.32,FX+.5,5.0,5.6,FX,1.2,-.15,-.03,out],[ty,FX-.1,4.8,5.3,FX,1.2,-.15,.02,lin],[fin,FX-.4,4.4,4.9,FX,1.2,-.15,.05,lin]];
const KZ=KA.map(k=>[k[0]+fin,...k.slice(1)]);
const scenes=[[0,KA],[c1,'tape'],[c2,KM],[c8,KT],[c12,KF],[c13,KZ]];
const scn=t=>{let i=0;while(i<scenes.length-1&&t>=scenes[i+1][0])i++;return i};
const shocks=[[.05,.30],[sw,.22],[t30,.10],[t175,.30],...aT.map(q=>[q,.09]),[five,.24],[tapS,.08],[hlS,.10]];
//==//
function world(t,i){const K=scenes[i][1];if(K===KZ)t-=fin;const isA=K===KA||K===KM||K===KZ;
 A0.visible=isA;ph.visible=deco.visible=K===KT||K===KF;
 if(isA){const hook=K!==KM;
  /* when each order's profit is taken: all at once in the hook, one by one in the count */
  const gT=j=>hook?sw+.10+j*.025:aT[j];
  const p=hook?pr(t,-.20,.05):1,s=hook&&t>.05?Math.exp(-(t-.05)*12)*Math.cos((t-.05)*32)*.12:0;
  let bump=0;for(let j=0;j<6;j++)if(t>gT(j))bump+=Math.exp(-(t-gT(j))*14)*.07;
  ret.position.set(0,RT/2+(1-p*p)*5,RZ);ret.rotation.y=-.06+(1-p)*.9;ret.scale.set(RS*(1+s*.3+bump),RS*(1-s+bump),RS*(1+s*.3+bump));
  wap.position.set(-.05,RT*(1-s+bump)+.012+(1-p*p)*5,RZ-.02);wap.rotation.set(-Math.PI/2,0,.08-.06+(1-p)*.9);
  chip.forEach((m,j)=>{const g=t>gT(j),d=t-gT(j);m.material.map=g?cX:cG;const q=g?1+.45*Math.exp(-d*14):1;m.scale.set(q,q,1);parc[j].position.y=PT/2+(g?Math.exp(-d*10)*Math.abs(Math.sin(d*26))*.10:0);m.position.y=parc[j].position.y+PT/2+.015});
  fly.forEach((m,n)=>{const j=Math.floor(n/3),k=n%3,a=gT(j)+k*.035,d0=a-.26,e=pr(t,d0,a);m.visible=t>=d0&&t<a;const[x,z]=PP[j];m.position.set(lerp(x,0,e)+(k-1)*.12*(1-e),lerp(PT+.1,RT+.15,e)+Math.sin(e*Math.PI)*1.9,lerp(z,RZ,e));m.rotation.set(e*9+k,e*5,k*2)});
  const tg=!hook&&t>=t175,d=t-t175;tag.visible=tg;if(tg){const q=pr(d,-.0,.14);tag.position.set(0,.50+(1-q*q)*3.2,RZ+1.22);tag.rotation.set(-.95+(d<.6?Math.exp(-d*10)*Math.sin(d*40)*.08:0),0,.03+(1-q)*.5)}
  const f=!hook&&t>=five-.16;c5m.visible=f;if(f){const q=pr(t,five-.16,five),dd=Math.max(0,t-five);c5m.position.set(1.95,.075+(1-q*q)*4+Math.exp(-dd*9)*Math.abs(Math.sin(dd*20))*.35,2.05);c5m.rotation.set((1-q)*5+Math.exp(-dd*7)*Math.sin(dd*18)*.5,Math.PI/2,0)}}
 if(K===KT){const p=out(pr(t,c8-.05,c8+.3));ph.position.set(FX,1.1+(1-p)*1.6,.1);ph.rotation.set(-Math.PI/2+.45,(1-p)*-2.4+.05*Math.sin(t*3),lerp(-.5,.03,p));calc(t<tapS+.16?0:1,t>=tapS&&t<tapS+.4?(t-tapS)/.4:null,t>=hlS?pr(t,hlS,hlS+.2):0)}
 if(K===KF){const p=out(pr(t,c12-.05,c12+.4));ph.position.set(FX,1.25+(1-p)*1.2,.1);ph.rotation.set(-Math.PI/2+.5,(1-p)*2.4+.06*Math.sin(t*2),lerp(.5,.03,p));calc(1,null,1)}
}
/* ---------- captions ---------- */
const C=[];const cap=(n,arr,e=.05)=>arr.forEach(([o,txt],i)=>C.push({s:at(n,o)-.05,e:i<arr.length-1?at(n,arr[i+1][0])-.05:end(n)+e,txt,f:n[0]==='w'}));
cap('w1',[[0,'*6 KA?!*'],[.60,'*KAISE?*']]);
cap('m2',[[0,'ek *ORDER* par'],[.48,'*BACHTE* hain']]);C[C.length-1].e=t30;
cap('m3',[[.22,'ek *RETURN* par'],[.78,'*KATTE* hain']]);C[C.length-1].e=t175-.3;
cap('w2',[[0,'toh *7 ORDER* mein'],[.70,'*BACHA* kya?']]);
cap('m6',[[.22,'*FREE* calculator'],[1.10,'apna *RETURN* daalo']]);
cap('m7',[[0,'*ASLI PROFIT* dikhega'],[1.04,'phir *DAAM* sahi rakho']]);
cap('m8',[[0,'*LINK* chahiye?'],[.80,'comment mein likho'],[1.90,'*"LINK"*']],.2);
C.sort((a,b)=>a.s-b.s).forEach((c,i)=>{if(C[i+1])c.e=Math.min(c.e,C[i+1].s)});
//==//
const hookK=t=>{rich('EK RETURN AAYA',258,82,1);const z=t>sw?1+.16*Math.exp(-(t-sw)*10):1;rich('*6 ORDER* KA',368,118,z);rich('PROFIT *GAYA!*',496,118,z)};
const chipO=(t,s,x,y=262)=>{const k=pop(t,s,.16);if(k<=0)return;G.save();G.translate(W/2,y);G.scale(k,k);G.font='900 48px Poppins';G.textAlign='center';G.textBaseline='middle';const w=G.measureText(x).width+80;G.fillStyle='#ffd91a';G.strokeStyle='#0b0b0d';G.lineWidth=8;G.beginPath();G.roundRect(-w/2,-42,w,84,42);G.stroke();G.fill();G.fillStyle='#0b0b0d';G.fillText(x,0,4);G.restore()};
function overlay(t){
 G.globalAlpha=1;
 G.drawImage(vig,0,0);G.globalCompositeOperation='overlay';G.drawImage(grain[Math.floor(t*30)%4],0,0,W,H);G.globalCompositeOperation='source-over';
 if(t<c1)hookK(t);if(t>=c13+.14)hookK(t-fin);
 if(t>=c1&&t<c2)chipO(t,c1+.12,'Aage FREE calculator dikhaunga');
 const ttl=(a,b,x,z=112,y=335)=>{if(t>=a&&t<b)rich(x,y,z,1+.7*Math.exp(-(t-a)*15))};
 ttl(c2+.06,t30,'1 ORDER',150,320);ttl(t30,c3,'*+₹30* PROFIT',132,320);if(t>=t30&&t<c3)note('har delivered order par',450,pr(t,t30,t30+.12));
 ttl(c3+.06,t175-.3,'1 RETURN',150,320);ttl(t175-.02,c4,'*−₹175*',220,330);if(t>=t175+.1&&t<c4)note('sellers ka bataya rate · apna panel check karo',492,pr(t,t175+.1,t175+.25));
 if(t>=c4+.1&&t<c5){const n=aT.filter(q=>t>=q).length;if(n){const a=aT[n-1];rich(`*${n}* ORDER`,300,n<6?150:140,1+.5*Math.exp(-(t-a)*16));rich(n<6?`₹${30*n}`:'*₹180* SAAF!',452,n<6?110:124,1+.3*Math.exp(-(t-a)*16))}else rich('GINO',300,130,1)}
 ttl(c5+.1,five,'*7 ORDER* · 1 RETURN',84,300);ttl(five,c8,'SIRF *₹5!*',210,330);if(t>=five+.1&&t<c8)note('₹180 kamai − ₹175 return = ₹5',492,pr(t,five+.1,five+.25));
 if(t>=five+.3&&t<c8)rich('seller dost ko *BHEJO*',1400,84,.78+.22*pop(t,five+.3,.12));
 ttl(c8+.1,hlS,'*FREE* CALCULATOR',96,300);ttl(hlS,c12,'SIRF *₹1* BACHA',110,300);if(t>=hlS+.1&&t<c12)note('har delivered order par · 7 mein 1 return',420,pr(t,hlS+.1,hlS+.25));
 for(const c of C)if(t>=c.s&&t<c.e){const n=c.txt.replace(/\*/g,'').length;rich(c.txt,1400,n<13?128:n<15?100:n<17?90:n<20?80:72,.78+.22*pop(t,c.s,.12),c.f)}
 if(t>=c12+.16&&t<c13){rich('*FREE* profit calculator',300,62,pop(t,c12+.16));bubble(t);note('bio mein bhi link hai',392,pr(t,c12+.5,c12+.7))}
 const fl=(s,d,a,c='255,255,255')=>{if(t>=s&&t<s+d){G.fillStyle=`rgba(${c},${a*(1-(t-s)/d)})`;G.fillRect(0,0,W,H)}};fl(.05,.1,.5);fl(sw,.12,.5,'255,40,40');fl(t175,.14,.6,'255,40,40');fl(saf,.12,.5);fl(five,.12,.7);fl(hlS,.1,.4);
}
function base(t,i,n=1){const k=scenes[i][1];
 if(k==='tape'){const d=t-c1;return clip(tape,d*30,1.03+.10*d+.4*Math.exp(-d*13),.42)}
 for(let j=0;j<n;j++){const q=t+j/n/60;setCam(q,k);world(q,i);ren.render(sc,cam);G.globalAlpha=1/(j+1);G.drawImage(ren.domElement,0,0)}G.globalAlpha=1}
const TR=[[c1,.22,'zoom'],[c2,.24,'whipU'],[c8,.28,'wipe'],[c12,.24,'zoom'],[c13,.26,'whipU']];
const hot=[[-1,.6],[sw-.1,sw+.4],[t175-.1,t175+.3],[c4,saf+.3],[five-.2,five+.3]];
window.frame=(t,blur=true)=>{t=cl(t,0,fin-.001);G.globalAlpha=1;const tr=TR.find(q=>t>=q[0]&&t<q[0]+q[1]);if(tr)trans(t,tr);else{const i=scn(t),K=scenes[i][1];let n=1;if(blur&&Array.isArray(K)){const a=pose(t,K),b=pose(t+1/60,K);const mv=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])+Math.hypot(a[3]-b[3],a[4]-b[4],a[5]-b[5])+Math.abs(a[6]-b[6])*3;n=mv>.3?6:mv>.1?4:mv>.045?3:1;if(n<3&&hot.some(h=>t>h[0]&&t<h[1]))n=3}base(t,i,n)}overlay(t);return o.toDataURL('image/jpeg',.93)};
window.meta={total:fin,sw,c1,c2,t30,c3,t175,c4,a0:aT[0],a1:aT[1],a2:aT[2],a3:aT[3],a4:aT[4],saf,c5,five,c8,tapS,hlS,c12,ty,c13};window.ready=1;
