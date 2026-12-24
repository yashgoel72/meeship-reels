import * as THREE from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const W=1080,H=1920,TL=await (await fetch('tl.json')).json(),L=TL;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t, pr=(t,a,b)=>cl((t-a)/(b-a));
const io=x=>x<.5?16*x**5:1-(-2*x+2)**5/2, out=x=>1-(1-x)**3, inn=x=>x**3, back=x=>1+2.7*(x-1)**3+1.7*(x-1)**2, lin=x=>x;
let seed=7;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
const at=(n,o=0)=>L[n][0]+o,end=n=>L[n][1];
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>hash(a+b*57.3);return lerp(lerp(h(i,j),h(i+1,j),u),lerp(h(i,j+1),h(i+1,j+1),u),v)};
await Promise.all(['700 40px Kalam','800 40px Poppins','900 40px Poppins','700 40px Poppins'].map(f=>document.fonts.load(f,'₹aक')));await document.fonts.ready;
const img=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>j(s);i.src=s});const lg=()=>{};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const ctex=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
lg('fonts');const ren=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);
ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.12;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,W/H,.05,80);
const hdr=await new HDRLoader().loadAsync('tex/env.hdr');const pm=new THREE.PMREMGenerator(ren);sc.environment=pm.fromEquirectangular(hdr).texture;sc.environmentIntensity=.62;sc.background=sc.environment;sc.backgroundBlurriness=.45;sc.backgroundIntensity=.7;
const sun=new THREE.DirectionalLight(0xffeedb,2.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;sun.shadow.bias=-.0004;sun.shadow.normalBias=.012;
const S=sun.shadow.camera;S.left=-5;S.right=5;S.top=6;S.bottom=-6;S.near=1;S.far=30;sc.add(sun,sun.target);
const TL2=new THREE.TextureLoader(),tx=async(u,srgb,rx,ry)=>{const t=await TL2.loadAsync(u);if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(rx){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry)}t.anisotropy=8;return t};
const [wd,wr,wn]=[await tx('tex/wood_diff.jpg',1,12,6),await tx('tex/wood_rough.jpg',0,12,6),await tx('tex/wood_nor_gl.jpg',0,12,6)];
const desk=new THREE.Mesh(new THREE.PlaneGeometry(120,60),new THREE.MeshStandardMaterial({map:wd,roughnessMap:wr,normalMap:wn,color:new THREE.Color(1.7,2.05,2.1)}));desk.rotation.x=-Math.PI/2;desk.position.x=22;desk.receiveShadow=true;sc.add(desk);

/* ---------- cues ---------- */
const sw=at('m1',.80),dbl=at('m1',1.96),gal=at('m2',.02),c2=at('n2',-.30),s2=at('n2',.06),big=at('n2',.24),c3=at('w2',-.05),c4=at('a1',-.10),tap=at('a1',.90),c6=at('m3',-.10),mG=at('m3',.10),mP=at('m3',.88),mR=at('m3',1.68),c9=at('w4',-.05),m28=at('m6',.02),b28=at('m6',.22),w3x=at('w5',.80),c10=at('m7',-.06),tp2=at('m7',.62),c12=at('m8',-.10),ty=at('m8',1.36),fin=TL.END,c13=fin-.34;
const kraft=(()=>{const[c,g]=mk(512,512);g.fillStyle='#c4935a';g.fillRect(0,0,512,512);for(let k=0;k<5000;k++){g.fillStyle=`rgba(${R()>.5?'255,225,180':'80,45,10'},${R()*.10})`;g.fillRect(R()*512,R()*512,R()*16,1.6)}return c})();
const topT=(()=>{const[c,g]=mk(640,512);g.drawImage(kraft,0,0,640,512);g.fillStyle='rgba(235,215,170,.85)';g.fillRect(0,206,640,96);g.strokeStyle='rgba(70,40,10,.5)';g.lineWidth=3;g.beginPath();g.moveTo(0,254);g.lineTo(640,254);g.stroke();g.fillStyle='#fdfdfb';g.fillRect(360,40,220,180);g.fillStyle='#161616';let x=378;while(x<560){const w=2+Math.floor(R()*6);g.fillRect(x,120,w,80);x+=w+2+Math.floor(R()*6)}g.fillRect(378,60,130,12);g.fillRect(378,84,90,10);return c})();
const mS=new THREE.MeshStandardMaterial({map:ctex(kraft),roughness:.9}),mT=new THREE.MeshStandardMaterial({map:ctex(topT),roughness:.85});
const BW=.68,BH=.40,BD=.54,boxG=new THREE.BoxGeometry(BW,BH,BD);
const box=p=>{const m=new THREE.Mesh(boxG,[mS,mS,mT,mS,mS,mS]);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const paper=(c,w,h,extra={})=>{const g=new THREE.PlaneGeometry(w,h,14,14);const p=g.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k)/w*2,y=p.getY(k)/h*2;p.setZ(k,.025*x*x+.02*Math.max(0,x*y))}g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:ctex(c),roughness:.85,side:2,...extra}));m.castShadow=m.receiveShadow=true;return m};
const priceC=(p,bg,fg,strike)=>{const[c,g]=mk(1100,520);g.fillStyle=bg;g.beginPath();g.moveTo(130,0);g.lineTo(1060,0);g.quadraticCurveTo(1100,0,1100,40);g.lineTo(1100,480);g.quadraticCurveTo(1100,520,1060,520);g.lineTo(130,520);g.lineTo(0,390);g.lineTo(0,130);g.closePath();g.fill();g.fillStyle='#3b2410';g.beginPath();g.arc(100,260,34,0,7);g.fill();g.fillStyle=fg;g.font='900 330px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText(p,600,285);return c};

/* ---------- station A: price tag and orders ---------- */
const A0=new THREE.Group();sc.add(A0);
const AO={alphaTest:.5};
const tagA=paper(priceC('₹150','#fdfdf6','#16161a'),2.7,1.28,AO),tagB=paper(priceC('₹250','#ffd91a','#0b7a3f'),2.7,1.28,AO);tagB.renderOrder=3;A0.add(tagA,tagB);
const strikeT=(()=>{const[c,g]=mk(900,300);g.strokeStyle='#e01020';g.lineWidth=52;g.lineCap='round';g.beginPath();g.moveTo(50,230);g.quadraticCurveTo(460,120,850,60);g.stroke();return ctex(c)})();
const strike=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.8),new THREE.MeshBasicMaterial({map:strikeT,transparent:true,depthTest:false,toneMapped:false}));strike.rotation.x=-Math.PI/2;strike.renderOrder=4;A0.add(strike);
const COIN=(()=>{const[c,g]=mk(256,256);g.fillStyle='#e7b93c';g.fillRect(0,0,256,256);g.strokeStyle='#9a6d12';g.lineWidth=10;g.beginPath();g.arc(128,128,110,0,7);g.stroke();g.fillStyle='#7a520a';g.font='900 120px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText('₹10',128,136);return ctex(c)})();const gM=new THREE.MeshStandardMaterial({color:0xe9b741,metalness:1,roughness:.3}),gF=new THREE.MeshStandardMaterial({map:COIN,metalness:.6,roughness:.36}),bigG=new THREE.CylinderGeometry(.34,.34,.09,48);
const bcoin=p=>{const m=new THREE.Mesh(bigG,[gM,gF,gF]);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const abox=[...Array(10)].map((_,i)=>({m:bcoin(A0),x:(i%5-2)*.76,z:1.12+Math.floor(i/5)*.74,r:Math.PI/2+(hash(i+3)-.5)*.3}));

/* ---------- station B: before and after notes ---------- */
const BX=10,B0=new THREE.Group();B0.position.x=BX;sc.add(B0);
const noteC=(h,p,s,bg,fg)=>{const[c,g]=mk(1300,800);g.fillStyle=bg;g.fillRect(0,0,1300,800);for(let k=0;k<2500;k++){g.fillStyle=`rgba(120,95,50,${R()*.05})`;g.fillRect(R()*1300,R()*800,R()*4,R()*3)}g.textAlign='center';g.fillStyle='#1a1a1e';g.font='900 100px Poppins';g.fillText(h,650,150);g.fillStyle=fg;g.font='900 380px Poppins';g.fillText(p,650,530);g.fillStyle='#1a1a1e';g.font='700 92px Poppins';g.fillText(s,650,710);return c};
const nA=paper(noteC('SOCHA THA','₹100','₹250 − ₹150','#fbf7ea','#0b8f4d'),3.4,2.09),nB=paper(noteC('ASAL MEIN','₹34','har delivered order par','#ffe94d','#c5101a'),3.4,2.09);B0.add(nA,nB);
const coinT=(()=>{const[c,g]=mk(256,256);g.fillStyle='#e7b93c';g.fillRect(0,0,256,256);g.strokeStyle='#9a6d12';g.lineWidth=10;g.beginPath();g.arc(128,128,110,0,7);g.stroke();g.fillStyle='#7a520a';g.font='900 150px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText('₹',128,138);return ctex(c)})();
const cM=new THREE.MeshStandardMaterial({color:0xe9b741,metalness:1,roughness:.3}),cF=new THREE.MeshStandardMaterial({map:coinT,metalness:.75,roughness:.34});
const coinG=new THREE.CylinderGeometry(.26,.26,.06,40);const coins=[...Array(26)].map(()=>{const m=new THREE.Mesh(coinG,[cM,cF,cF]);m.castShadow=true;B0.add(m);return m});

/* ---------- station C: profit per order as coin stacks ---------- */
const CX=20,C0=new THREE.Group();C0.position.x=CX;sc.add(C0);
const stkG=new THREE.CylinderGeometry(.44,.44,.056,48),SX=[-1.06,0,1.06];
const stk=[12,10,44].map((n,s)=>[...Array(n)].map((_,i)=>{const m=new THREE.Mesh(stkG,[cM,cF,cF]);m.castShadow=m.receiveShadow=true;C0.add(m);return{m,i,x:SX[s]+(hash(i+s*40)-.5)*.05,z:(hash(i+s*40+9)-.5)*.05,r:hash(i+s*17)*6}}));
const lab=(a,b,bg,fg)=>{const[c,g]=mk(760,560);g.fillStyle=bg;g.beginPath();g.roundRect(0,0,760,560,50);g.fill();g.textAlign='center';g.fillStyle='#16161a';g.font='900 128px Poppins';g.fillText(a,380,190);g.fillStyle=fg;g.font='900 270px Poppins';g.fillText(b,380,465);return c};
const ct=[['GST','₹12'],['PACKING','₹10'],['RETURN','₹44']].map((c,i)=>{const m=paper(lab(...c,i==2?'#ffd91a':'#fdfdf6',i==2?'#c5101a':'#16161a'),1.0,.74,AO);m.position.set(SX[i],.33,1.02);m.rotation.set(-1.0,0,(1-i)*.03);C0.add(m);return m});

/* ---------- station D: phone with the real calculator ---------- */
const FX=30,ph=new THREE.Group();sc.add(ph);
const body=new THREE.Mesh(new RoundedBoxGeometry(2.36,4.2,.2,6,.1),new THREE.MeshPhysicalMaterial({color:0x15161a,metalness:.6,roughness:.3,clearcoat:1}));body.castShadow=true;ph.add(body);
const T01=[await img('tex/c0.png'),await img('tex/c4.png')],SH=1428;
const[sc2,sg2]=mk(780,SH),st=ctex(sc2);let skey='';
function screen(k,tp,hl=0){const key=[k,tp?.toFixed(2),hl.toFixed(2)].join();if(key===skey)return;skey=key;const g=sg2;g.save();g.clearRect(0,0,780,SH);g.beginPath();g.roundRect(0,0,780,SH,66);g.clip();g.fillStyle='#fff';g.fillRect(0,0,780,SH);
 g.drawImage(T01[k],0,105,780,1323);g.fillStyle='#111';g.font='700 28px Poppins';g.fillText('9:41',50,62);g.fillStyle='#000';g.beginPath();g.roundRect(300,22,180,40,20);g.fill();
 if(tp!=null&&tp<1){g.fillStyle=`rgba(230,20,50,${.6*(1-tp)})`;g.beginPath();g.arc(390,452,46+70*out(tp),0,7);g.fill()}
 if(hl>0){g.strokeStyle=k?'#0b9a55':'#e01020';g.lineWidth=12;g.beginPath();const w=(1-hl)*60;g.roundRect((k?474:504)-w,1310-w,(k?156:124)+w*2,104+w*2,30);g.stroke()}
 g.restore();st.needsUpdate=true}
const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.22,2.22*SH/780),new THREE.MeshBasicMaterial({map:st,transparent:true,toneMapped:false}));scr.position.z=.103;ph.add(scr);
const deco=new THREE.Group();deco.position.x=FX;for(let i=0;i<10;i++){const m=box(deco);m.position.set((i%2?1.75:-1.75)+(hash(i+60)-.5)*.3,BH/2,(i-4.5)*.75);m.rotation.y=(hash(i+50)-.5)*1.2}sc.add(deco);

/* ---------- station E: how many orders ---------- */
const EX=40,E0=new THREE.Group();E0.position.x=EX;sc.add(E0);
const ebox=[...Array(10)].map((_,i)=>({m:bcoin(E0),x:(i%5-2)*.76,z:-1.68+Math.floor(i/5)*.72,r:Math.PI/2+(hash(i+13)-.5)*.3}));
const tagQ=paper(priceC('₹ ?','#fdfdf6','#16161a'),2.9,1.37,AO),tagR=paper(priceC('₹319','#ffd91a','#0b7a3f'),3.1,1.47,AO);tagR.renderOrder=3;E0.add(tagQ,tagR);const ecoin=[...Array(26)].map(()=>{const m=new THREE.Mesh(coinG,[cM,cF,cF]);m.castShadow=true;E0.add(m);return m});
const mat=new THREE.Mesh(new THREE.PlaneGeometry(4.0,1.62),new THREE.MeshBasicMaterial({color:0x12b76a,transparent:true,toneMapped:false}));mat.rotation.x=-Math.PI/2;mat.position.set(0,.012,-1.32);E0.add(mat);

const seq=async(d,n)=>{const a=[];for(let i=1;i<=n;i++)a.push(await img(`foot/${d}/${String(i).padStart(3,'0')}.jpg`));return a};
const woman=await seq('woman',66);

/* ---------- camera ---------- */
const KA=[[-.6,0,10.6,1.5,0,0,.1,.06],[.42,.05,9.4,1.2,.02,0,.1,.0,out],[sw-.05,0,8.9,1.1,.02,0,.05,-.02,lin],[sw+.12,.05,8.3,1.1,.02,0,-.05,.03,out],[dbl,.05,8.3,1.1,0,0,0,.0,lin],[dbl+.4,-.1,9.2,1.5,0,0,.15,-.02,io],[at('w1')-.06,-.12,8.6,1.4,0,0,.15,.02,lin],
 [at('w1')+.24,-.8,3.6,3.2,-.1,.1,.9,-.10,io],[gal-.03,.5,3.1,3.0,.1,.1,.9,.08,lin],[gal+.13,0,3.8,.9,0,.2,-.7,-.20,out],[c2,.05,3.2,.7,0,.2,-.7,-.26,lin]];
const KB=[[c2-.2,BX+.4,4.2,1.2,BX,0,-1.1,.18],[c2+.22,BX+.05,5.6,.4,BX,0,-1.1,.04,out],[s2-.12,BX,5.2,.4,BX,0,-1.1,.0,lin],[s2+.18,BX,8.6,1.1,BX,0,-.25,-.04,io],[big-.03,BX,8.4,1.0,BX,0,-.2,-.01,lin],[big+.10,BX,9.2,1.1,BX,0,-.2,.06,out],[c3,BX,8.2,1.0,BX,0,-.1,-.02,lin]];
const KT=[[c4-.1,FX-1.4,6.8,4.4,FX,.6,0,.24],[c4+.36,FX-.4,6.0,4.9,FX,.9,.35,.05,out],[tap-.10,FX-.1,5.8,4.8,FX,.9,.4,.0,lin],[tap+.25,FX+.15,5.35,4.7,FX+.03,.8,.5,-.05,io],[at('a1',2.6),FX+.05,5.2,4.6,FX+.03,.8,.5,.02,lin],[c6,FX-.1,5.5,4.8,FX,.8,.4,.05,io]];
const KC=[[c6-.1,CX+2.6,2.6,7.4,CX,.5,.2,.18],[c6+.28,CX+.4,2.9,7.6,CX,.75,.2,.02,out],[mP-.05,CX-.3,2.9,7.5,CX,.8,.2,-.01,lin],[mR-.05,CX+.1,3.0,7.6,CX,.85,.2,.0,lin],[mR+.6,CX+.5,3.8,8.6,CX,1.05,0,.03,io],[c9,CX+.8,3.5,8.1,CX+.03,1.05,0,-.02,lin]];
const KE=[[c9-.1,EX+.6,10.4,2.0,EX,0,-.6,.18],[c9+.3,EX+.1,8.7,1.6,EX,0,-.9,.03,out],[m28-.1,EX-.05,8.1,1.5,EX,0,-.8,-.03,lin],[b28+.1,EX,10.4,1.5,EX,0,.2,.05,out],[at('w5')+.4,EX,9.9,1.4,EX,0,.2,-.02,lin],[w3x+.2,EX-.2,9.3,2.4,EX,0,.2,.04,io],[c10,EX-.3,9.0,2.6,EX,0,.2,.07,lin]];
const KD=[[c10-.1,FX-1.0,6.9,3.2,FX,.2,.3,.2],[c10+.30,FX-.2,6.3,1.8,FX,.2,.55,.03,out],[tp2-.04,FX-.05,6.0,1.7,FX,.2,.6,-.03,lin],[tp2+.14,FX,5.6,1.6,FX,.2,.6,.02,out],[c12,FX+.1,5.4,1.6,FX,.2,.62,-.03,lin]];
const KF=[[c12-.1,FX+1.7,5.2,5.6,FX,1.2,-.1,-.2],[c12+.32,FX+.5,5.0,5.6,FX,1.2,-.15,-.03,out],[ty,FX-.1,4.8,5.3,FX,1.2,-.15,.02,lin],[fin,FX-.4,4.4,4.9,FX,1.2,-.15,.05,lin]];
const KZ=KA.map((k,i)=>[k[0]+fin,...k.slice(1)]);
const scenes=[[0,KA],[c2,KB],[c3,'w1'],[c4,KT],[c6,KC],[c9,KE],[c10,KD],[c12,KF],[c13,KZ]];
const scn=t=>{let i=0;while(i<scenes.length-1&&t>=scenes[i+1][0])i++;return i};
const shocks=[[.12,.12],[sw+.10,.18],[dbl+.25,.12],[gal,.22],[c2+.2,.08],[s2+.16,.18],[big,.24],[c4+.3,.08],[tap,.06],[mG+.05,.06],[mP+.05,.06],[mR+.6,.14],[b28,.26],[w3x,.12],[tp2,.06]];
function pose(t,K){let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1],e=(b[8]||io)(cl((t-a[0])/(b[0]-a[0])));const v=[];for(let k=1;k<8;k++)v.push(lerp(a[k],b[k],e));
 const n=(f,s)=>Math.sin(t*f+s)+.5*Math.sin(t*f*2.3+s*2);v[0]+=n(2.1,1)*.016;v[1]+=n(1.7,2)*.012;v[3]+=n(1.9,4)*.012;v[5]+=n(2.4,5)*.012;v[6]+=n(1.3,3)*.004;
 for(const[s,m]of shocks)if(t>=s){const d=t-s,q=m*Math.exp(-d*9);v[0]+=q*Math.sin(d*75);v[3]+=q*Math.cos(d*68);v[5]+=q*Math.sin(d*83);v[6]+=q*.35*Math.sin(d*60)}return v}
function setCam(t,K){const v=pose(t,K);cam.position.set(v[0],v[1],v[2]);cam.up.set(0,1,-1).normalize();cam.lookAt(v[3],v[4],v[5]);cam.rotateZ(v[6]);sun.target.position.set(v[3],0,v[5]);sun.position.set(v[3]-5.4,6.8,v[5]-3.0)}
const flat=(m,x,y,z,r=0,tx_=0,ty_=0)=>{m.position.set(x,y,z);m.rotation.set(-Math.PI/2+tx_,ty_,r)};
const drop=(q,t,a,h=5,y0=BH/2)=>{const p=pr(t,a-.24,a);q.m.visible=p>0;const s=t>=a?Math.exp(-(t-a)*13)*Math.cos((t-a)*32)*.22:0;q.m.position.set(q.x,y0+(1-p*p)*h,q.z);q.m.rotation.set((1-p)*1.4*(hash(q.x*9+q.z)-.5),q.r+(1-p)*2*(hash(q.z*7)-.5),(1-p)*1.2);q.m.scale.set(1+s*.2,1-s,1+s*.2)};
function world(t,i){const K=scenes[i][1];if(K===KZ)t-=fin;
 A0.visible=K===KA||K===KZ;B0.visible=K===KB;C0.visible=K===KC;ph.visible=deco.visible=K===KD||K===KF||K===KT;E0.visible=K===KE;
 if(A0.visible){flat(tagA,-.25,.03,-1.27,.04);strike.visible=false;strike.position.set(.15,.2,-.85);strike.scale.set(Math.max(.01,pr(t,sw-.12,sw)),1,1);
  const p=pr(t,sw-.10,sw+.10);tagB.visible=p>0;const l=t>sw+.1?Math.exp(-(t-sw-.1)*10)*Math.cos((t-sw)*28)*.06:0;flat(tagB,.2,.10+(1-p*p)*4+Math.max(0,l),.06,lerp(.9,-.07,p)+l,(1-p)*-.9);
  const e=gal>0&&t>gal?out(pr(t,gal,c2)):0;
  abox.forEach((q,k)=>{drop(q,t,dbl-.10+k*.036,4,.045);if(e){q.m.position.x+=e*(hash(k+70)-.5)*2.4;q.m.position.y+=e*1.6*hash(k+80);q.m.rotation.z+=e*(hash(k+90)-.5)*2.4}})}
 if(K===KB){flat(nA,0,.03,-1.1,.04);const p=pr(t,s2-.06,s2+.16);nB.visible=p>0;const l=t>s2+.16?Math.exp(-(t-s2-.16)*10)*Math.cos((t-s2)*28)*.05:0;flat(nB,.05,.05+(1-p*p)*4.4,1.15,lerp(-.9,-.05,p)+l,(1-p)*-.8);
  coins.forEach((m,i)=>{const d=t-big;m.visible=d>0&&d<1.3;if(!m.visible)return;const a=hash(i*3.1)*6.283,sp=1.5+hash(i+5)*4;m.position.set(Math.cos(a)*sp*d,.5+(4.5+hash(i+9)*3.5)*d-6.5*d*d,Math.sin(a)*sp*d);if(m.position.y<.04)m.position.y=.04;m.rotation.set(d*9*(hash(i)-.3),a,d*8*(hash(i+2)-.4))})}
 if(K===KC)stk.forEach((a,s)=>a.forEach(q=>{const T=[mG,mP,mR][s]+q.i*[.026,.026,.016][s],p=pr(t,T-.16,T);q.m.visible=p>0;q.m.position.set(q.x,.028+q.i*.058+(1-p*p)*2.4,q.z);q.m.rotation.set((1-p)*.6,q.r,0)}));
 if(K===KE){mat.material.opacity=.95;mat.visible=t>=c9+.18;mat.scale.setScalar(.8+.2*back(pr(t,c9+.18,c9+.34)));ebox.forEach((q,k)=>{drop(q,t,c9+.02+k*.02,3,.06);if(t>w3x&&t<w3x+.4)q.m.position.y+=.35*Math.sin(pr(t,w3x+(k%5)*.02,w3x+.28+(k%5)*.02)*Math.PI)});
  const p=pr(t,b28-.20,b28),l=t>b28?Math.exp(-(t-b28)*10)*Math.cos((t-b28)*28)*.06:0;flat(tagQ,0,.04,.92,.05+.03*Math.sin(t*9));tagQ.visible=t>=c9&&p<1;tagR.visible=p>0;flat(tagR,0,.1+(1-p*p)*4.4+Math.max(0,l),.92,lerp(-.9,-.05,p)+l,(1-p)*.8);
  ecoin.forEach((m,i)=>{const d=t-b28;m.visible=d>0&&d<1.3;if(!m.visible)return;const a=hash(i*3.7)*6.283,sp=1.5+hash(i+5)*4;m.position.set(Math.cos(a)*sp*d,Math.max(.04,.5+(4.5+hash(i+9)*3.5)*d-6.5*d*d),.9+Math.sin(a)*sp*d);m.rotation.set(d*9*(hash(i)-.3),a,d*8*(hash(i+2)-.4))})}
 if(K===KT){const p=out(pr(t,c4-.05,c4+.32));ph.position.set(FX,1.1+(1-p)*1.6,.1);ph.rotation.set(-Math.PI/2+.45,(1-p)*-2.4+.05*Math.sin(t*3),lerp(-.5,.03,p));screen(0,null,t>tap?out(pr(t,tap,tap+.2)):0)}
 if(K===KD){const p=out(pr(t,c10-.1,c10+.32));ph.position.set(FX,.14+(1-p)*2.6,.1);ph.rotation.set(-Math.PI/2+(1-p)*.7,(1-p)*-.9,lerp(.9,-.03,p)+.05*pr(t,c10,c12));screen(t<tp2?0:1,t>=tp2&&t<tp2+.4?(t-tp2)/.4:null,t>=tp2+.3?out(pr(t,tp2+.3,tp2+.5)):0)}
 if(K===KF){const p=out(pr(t,c12-.05,c12+.4));ph.position.set(FX,1.25+(1-p)*1.2,.1);ph.rotation.set(-Math.PI/2+.5,(1-p)*2.4+.06*Math.sin(t*2),lerp(.5,.03,p));screen(1,null,1)}
}
/* ---------- captions: one to three words at a time, on the voice ---------- */
const C=[];const cap=(n,arr,e=.05)=>arr.forEach(([o,txt],i)=>C.push({s:at(n,o)-.05,e:i<arr.length-1?at(n,arr[i+1][0])-.05:end(n)+e,txt,f:n[0]==='w'}));
cap('w1',[[0,'*₹100!*'],[.62,'simple!']]);
cap('n2',[]);
cap('w2',[[0,'*KYA?!*'],[.66,'baaki *₹66* kahan gaye?']]);
cap('a1',[[0,'*FREE* calculator'],[.70,'sab *DIKHA* deta hai'],[1.70,'*END TAK* dekhna'],[2.62,'*LINK* de dunga']]);
cap('m3',[]);
cap('w4',[[0,'poore *₹100* bachane'],[1.22,'daam *KYA* rakhu?']]);
cap('m6',[]);
cap('w5',[[0,'*BAAP RE!*'],[.78,'*₹69* zyada!']]);
cap('m7',[[0,'daam rakhne se'],[.58,'*PEHLE*'],[.98,'yahan *CHECK* karo']]);
cap('m8',[[0,'*LINK* chahiye?'],[.64,'comment mein likho'],[1.42,'*"LINK"*']],.2);
C.sort((a,b)=>a.s-b.s).forEach((c,i)=>{if(C[i+1])c.e=Math.min(c.e,C[i+1].s)});
const o=document.getElementById('o'),G=o.getContext('2d');
const grain=[0,1,2,3].map(()=>{const[c,g]=mk(270,480);const d=g.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=16}g.putImageData(d,0,0);return c});
const vig=(()=>{const[c,g]=mk(W,H);const r=g.createRadialGradient(W/2,H/2,H*.33,W/2,H/2,H*.64);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(0,0,0,.40)');g.fillStyle=r;g.fillRect(0,0,W,H);return c})();
function words(txt){const a=[];txt.split('*').forEach((s,i)=>s.trim().split(/\s+/).filter(Boolean).forEach(x=>a.push([x,i%2])));return a}
function rich(txt,y,size,sc,f){if(sc<=0)return;G.save();G.translate(W/2,y);G.scale(sc,sc);G.textAlign='left';G.textBaseline='middle';G.font=`900 ${size}px Poppins`;G.lineJoin='round';
 const ws=words(txt),sp=size*.26;const lines=[[]];let x=0;for(const q of ws){const wd=G.measureText(q[0]).width;if(x+wd>900&&x){lines.push([]);x=0}lines.at(-1).push([...q,wd]);x+=wd+sp}
 lines.forEach((l,j)=>{const tw=l.reduce((a,q)=>a+q[2]+sp,-sp);let px=-tw/2,py=(j-(lines.length-1)/2)*size*1.14;for(const q of l){G.lineWidth=size*.24;G.strokeStyle='#0b0b0d';G.shadowColor='rgba(0,0,0,.5)';G.shadowBlur=18;G.shadowOffsetY=6;G.strokeText(q[0],px,py);G.shadowColor='transparent';G.fillStyle=q[1]?'#ffd91a':f?'#ffd3e4':'#fff';G.fillText(q[0],px,py);px+=q[2]+sp}});G.restore()}
const note=(s,y,a=1)=>{G.save();G.globalAlpha=a;G.font='700 38px Poppins';G.textAlign='center';const w=G.measureText(s).width+56;G.fillStyle='rgba(10,10,12,.80)';G.beginPath();G.roundRect(W/2-w/2,y-46,w,66,33);G.fill();G.fillStyle='#fff';G.fillText(s,W/2,y);G.restore()};
const pop=(t,s,d=.16)=>back(pr(t,s,s+d));
const hookK=t=>{rich('*₹150* KA MAAL',312,100,1);rich('*₹250* MEIN BECHA',427,92,t>sw&&t<sw+.6?1+.14*Math.exp(-(t-sw)*9):1);const k=at('m1',1.96);rich('kitna *BACHA?*',1430,112,t>k?1+.10*cl((t-k)*9)+.16*Math.exp(-(t-k)*10):1)};
function bubble(t){const k=pop(t,c12+.25,.2);G.save();G.translate(W/2,1180);G.scale(k,k);G.shadowColor='rgba(0,0,0,.45)';G.shadowBlur=40;G.fillStyle='#fff';G.beginPath();G.roundRect(-410,-85,820,170,85);G.fill();G.shadowColor='transparent';G.textBaseline='middle';const n=Math.round(cl((t-ty)/.26)*4);G.font=n?'900 92px Poppins':'700 54px Poppins';G.fillStyle=n?'#1E3A8A':'#9aa3b2';G.fillText(n?'LINK'.slice(0,n):'Comment likho…',-350,8);G.font='800 56px Poppins';G.fillStyle='#0A84FF';G.fillText('Post',240,6);G.restore()}
function overlay(t){
 G.globalAlpha=1;
 if(t>=gal&&t<c2){G.globalCompositeOperation='multiply';G.fillStyle='rgba(255,40,40,.75)';G.fillRect(0,0,W,H);G.globalCompositeOperation='source-over'}
 G.drawImage(vig,0,0);G.globalCompositeOperation='overlay';G.drawImage(grain[Math.floor(t*30)%4],0,0,W,H);G.globalCompositeOperation='source-over';
 if(t<at('w1')-.05)hookK(t);if(t>=c13+.14)hookK(t-fin);
 if(t>=gal&&t<c2){const d=t-gal;G.save();G.translate(W/2,820);G.rotate(-.09);G.translate(-W/2,-820);rich('*GALAT!*',820,218,(1+1.6*Math.exp(-d*20))*(1+.10*d));G.restore()}
 if(t>=big&&t<c3)rich('SIRF *₹34!*',300,120,1+.3*Math.exp(-(t-big)*11));
 if(t>=at('w1',.1)&&t<gal){const k=pop(t,at('w1',.1),.16);G.save();G.translate(W/2,262);G.scale(k,k);G.font='900 50px Poppins';G.textAlign='center';G.textBaseline='middle';G.fillStyle='#ffd91a';G.strokeStyle='#0b0b0d';G.lineWidth=8;G.beginPath();G.roundRect(-370,-42,740,84,42);G.stroke();G.fill();G.fillStyle='#0b0b0d';G.fillText('Aage FREE tool dikhaunga',0,4);G.restore()}
 const ttl=(a,b,x)=>{if(t>=a&&t<b)rich(x,330,118,1+.9*Math.exp(-(t-a)*15))};ttl(mG,mP,'GST *₹12*');ttl(mP,mR,'PACKING *₹10*');ttl(mR,c9,'RETURN *₹44*');
 if(t>=big+.12&&t<c3)note('har delivered order par',412,pr(t,big+.12,big+.2));
 if(t>=mG&&t<mR)note('daam mein 5% GST · shipping customer deta hai',1385,pr(t,mG,mG+.1));
 if(t>=mR&&t<c9){const a=pr(t,mR,mR+.1);note('10 order mein 2 return, ₹175 har return',1385,a);note('sellers ke mutabik · apna panel dekho',1462,a)}
 if(t>=c9+.2&&t<b28)rich('*₹100* BACHANA HAI',330,84,pop(t,c9+.2));
 if(t>=b28&&t<c10){const d=t-b28;rich('*₹319!*',335,230,1+1.4*Math.exp(-d*16)+.03*d)}
 for(const c of C)if(t>=c.s&&t<c.e){const n=c.txt.replace(/\*/g,'').length;rich(c.txt,(u=>u>=c4&&u<c6||u>=c10&&u<c12)((c.s+c.e)/2)?262:c.s>=c9-.1&&c.s<m28-.2?1165:1400,n<13?128:n<15?100:n<17?86:78,.78+.22*pop(t,c.s,.12),c.f)}
 if(t>=c12+.16&&t<c13){rich('*FREE* calculator',300,98,pop(t,c12+.16));bubble(t);note('bio mein bhi link hai',392,pr(t,c12+.5,c12+.7))}
 const fl=(s,d,a,c='255,255,255')=>{if(t>=s&&t<s+d){G.fillStyle=`rgba(${c},${a*(1-(t-s)/d)})`;G.fillRect(0,0,W,H)}};fl(sw+.08,.1,.4);fl(gal,.14,.8);fl(big,.14,.7);fl(b28,.14,.8);fl(mR+.6,.1,.3);
}
function clip(a,i,z,cy=.45){G.save();G.translate(W/2,H*cy);G.scale(z,z);G.drawImage(a[cl(Math.round(i),0,a.length-1)],-W/2,-H*cy,W,H);G.restore()}
function base(t,i,n=1){const k=scenes[i][1];
 if(k==='w1'){const d=t-c3;return clip(woman,d*20,1.02+.13*d+.45*Math.exp(-d*13)+(d>.5?.14*(1-Math.exp(-(d-.5)*20)):0),.38)}
 for(let j=0;j<n;j++){const q=t+j/n/60;setCam(q,k);world(q,i);ren.render(sc,cam);G.globalAlpha=1/(j+1);G.drawImage(ren.domElement,0,0)}G.globalAlpha=1}
const TR=[[c2,.26,'spin'],[c3,.16,'glitch'],[c4,.26,'whipL'],[c6,.24,'whipU'],[c9,.30,'wipe'],[c10,.26,'spin'],[c12,.24,'zoom'],[c13,.26,'whipU']];
const[ca,ga]=mk(W,H),[cb,gb]=mk(W,H);let caKey=-1;const[cs,gs]=mk(W,H);
const sheetC=(()=>{const[c,g]=mk(1500,2120);g.drawImage(topT,0,0,1500,2120);return c})();const CUTY=900;
function trans(t,tr){const[s,d,ty]=tr,p=pr(t,s,s+d);if(caKey!==s){caKey=s;G.globalAlpha=1;base(s-1/60,scn(s-.001));ga.drawImage(o,0,0)}
 base(t,scn(t),1);gb.drawImage(o,0,0);
 const M=ty==='slice'||ty==='wipe'?7:9;
 const g=gs;
 for(let j=0;j<M;j++){const q=cl(p+j/M/30/d);g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);g.save();
  if(ty==='whipL'||ty==='whipU'){const e=io(q),v=ty==='whipU';g.drawImage(ca,v?0:-e*W,v?-e*H:0);g.drawImage(cb,v?0:(1-e)*W,v?(1-e)*H:0)}
  else if(ty==='zoom'){const e=inn(q);if(q<.5){const z=1+5*inn(q*2);g.translate(W/2,H*.46);g.scale(z,z);g.drawImage(ca,-W/2,-H*.46)}else{const z=1+.9*(1-out((q-.5)*2));g.translate(W/2,H*.46);g.scale(z,z);g.drawImage(cb,-W/2,-H*.46)}}
  else if(ty==='spin'){const f=q<.5,z=f?1+1.6*inn(q*2):1+1.2*(1-out(q*2-1)),a=f?1.3*inn(q*2):-1.0*(1-out(q*2-1));g.translate(W/2,H/2);g.rotate(a);g.scale(z,z);g.drawImage(f?ca:cb,-W/2,-H/2)}
  else if(ty==='slice'){const e=inn(cl((q-.28)/.72));g.drawImage(cb,0,0);const half=(up)=>{g.save();g.translate(0,up?-e*H*.62:e*H*1.0);if(!up){g.translate(W/2,CUTY);g.rotate(e*.35);g.translate(-W/2,-CUTY)}else g.rotate(-e*.06);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.beginPath();up?g.rect(-200,-200,W+400,CUTY+200):g.rect(-300,CUTY,W+600,H);g.clip();g.drawImage(ca,0,0);g.restore()};half(1);half(0)}
  else if(ty==='wipe'){const e=q;const x=lerp(W*1.9,-W*1.9,e),r=lerp(.5,-.35,e);g.drawImage(cb,0,0);g.save();g.beginPath();g.rect(-10,-10,Math.max(0,x-0+10),H+20);g.clip();g.drawImage(ca,0,0);g.restore();g.translate(x,H/2);g.rotate(r);g.scale(1.25,1.25);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=60;g.drawImage(sheetC,-750,-1060)}
  else if(ty==='glitch'){g.drawImage(p<.35?ca:cb,0,0)}
  else g.drawImage(cb,0,0);
  g.restore();G.globalAlpha=1/(j+1);G.drawImage(cs,0,0)}
 G.globalAlpha=1;
 if(ty==='slice'&&p<.5){const a=p<.18?p/.18:1;G.save();G.shadowColor='#fff';G.shadowBlur=40;G.fillStyle=`rgba(255,255,255,${1-pr(p,.25,.5)})`;G.fillRect(0,CUTY-5,W*a,10);G.restore()}
 if(ty==='glitch'){const q=p<.35?ca:cb;for(let k=0;k<9;k++){const y=hash(k+Math.floor(t*30)*7)*H,h=40+hash(k*3+t*30)*170,dx=(hash(k*5+t*60)-.5)*420*(1-p);G.drawImage(q,0,y,W,h,dx,y,W,h)}G.globalCompositeOperation='screen';G.globalAlpha=.35*(1-p);G.fillStyle='#ff2050';G.fillRect(0,0,W,H);G.globalCompositeOperation='source-over';G.globalAlpha=1}
}
window.frame=(t,blur=true)=>{t=cl(t,0,fin-.001);G.globalAlpha=1;const tr=TR.find(q=>t>=q[0]&&t<q[0]+q[1]);if(tr)trans(t,tr);else{const i=scn(t),K=scenes[i][1];let n=1;if(blur&&Array.isArray(K)){const a=pose(t,K),b=pose(t+1/60,K);const mv=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])+Math.hypot(a[3]-b[3],a[5]-b[5])+Math.abs(a[6]-b[6])*3;n=mv>.3?6:mv>.1?4:mv>.045?3:1;if(n<3&&(t<.3||(t>sw-.1&&t<sw+.3)||(t>dbl-.3&&t<dbl+.4)||(t>s2-.1&&t<s2+.3)||(t>big&&t<big+.5)||(t>mG-.1&&t<mP+.4)||(t>mR-.1&&t<mR+.8)||(t>b28-.2&&t<b28+.6)))n=3}base(t,i,n)}overlay(t);return o.toDataURL('image/jpeg',.93)};
window.meta={total:fin,sw,dbl,gal,c2,s2,big,c3,c4,tap,c6,mG,mP,mR,c9,m28,b28,w3x,c10,tp2,c12,ty,c13};window.ready=1;
