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
const w1c=at('w1',-.05),gal=at('m2',.02),c2=at('n2',-.30),zero=at('n2',-.02),ch4=at('n2',.70),c3=at('w2',-.05),cA=at('a1',-.06),tap=at('a1',.42),cP=at('a1',.86),cS=at('a1',1.60),s10=at('a1',2.18),cB=at('b1',-.06),rk=at('b1',1.90),res=at('b1',2.44),cC=at('c1',-.06),cG=at('c1',1.46),fl0=at('c1',1.98),c4=at('w3',-.05),cD=at('d1',-.05),dB=at('d1',.36),t147=at('d1',1.26),t55=at('d1',2.34),cW=at('w4',-.05),cFr=at('d2',-.05),fl4=cFr+.16,cE=at('m8',-.05),sv=at('m8',.06),snd=at('m8',.62),cT=at('m8',1.42),ty=at('m8',2.06),fin=TL.END,c13=fin-.34;
const src=await Promise.all([1,2,3,4].map(i=>img(`tex/src-00${i}.jpg`)));
const [iA,iB,a4,rz,lc,pc]=await Promise.all(['A.jpg','B.jpg','a4-01.png','rz.png','lc.png','pc.png'].map(f=>img('tex/'+f)));
const P4=await Promise.all([1,2,3,4].map(i=>img(`tex/p${i}.jpg`)));
const AO={alphaTest:.5};
const station=x=>{const g=new THREE.Group();g.position.x=x;sc.add(g);return g};

const paper=(c,w,h,extra={})=>{const g=new THREE.PlaneGeometry(w,h,14,14);const p=g.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k)/w*2,y=p.getY(k)/h*2;p.setZ(k,.025*x*x+.02*Math.max(0,x*y))}g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:ctex(c),roughness:.85,side:2,...extra}));m.castShadow=m.receiveShadow=true;return m};
const noteC=(h,p,s,bg,fg)=>{const[c,g]=mk(1300,800);g.fillStyle=bg;g.fillRect(0,0,1300,800);for(let k=0;k<2500;k++){g.fillStyle=`rgba(120,95,50,${R()*.05})`;g.fillRect(R()*1300,R()*800,R()*4,R()*3)}g.textAlign='center';g.fillStyle='#1a1a1e';g.font='900 100px Poppins';g.fillText(h,650,150);g.fillStyle=fg;g.font='900 380px Poppins';g.fillText(p,650,530);g.fillStyle='#1a1a1e';g.font='700 92px Poppins';g.fillText(s,650,710);return c};
const coinT=(()=>{const[c,g]=mk(256,256);g.fillStyle='#e7b93c';g.fillRect(0,0,256,256);g.strokeStyle='#9a6d12';g.lineWidth=10;g.beginPath();g.arc(128,128,110,0,7);g.stroke();g.fillStyle='#7a520a';g.font='900 150px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText('₹',128,138);return ctex(c)})();
const cM=new THREE.MeshStandardMaterial({color:0xe9b741,metalness:1,roughness:.3}),cF=new THREE.MeshStandardMaterial({map:coinT,metalness:.75,roughness:.34});

/* ---------- station H: the four tools as cards ---------- */
const H0=station(0),CWd=1.94,CHt=2.12;
const NAMES=['LABEL CROP','PROFIT CALCULATOR','PHOTO RESIZER','LOW SHIPPING PHOTO'],COL=['#1E3A8A','#0b8f4d','#8a2be2','#e0301e'];
const cardC=(k,draw,name,bg='#fff')=>{const[c,g]=mk(970,1060);g.beginPath();g.roundRect(0,0,970,1060,56);g.clip();g.fillStyle=bg;g.fillRect(0,0,970,1060);g.save();g.beginPath();g.rect(30,30,910,790);g.clip();draw(g);g.restore();
 g.fillStyle=COL[k];g.fillRect(0,820,970,240);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';let z=130;const L=name.split('|');do{z-=4;g.font=`900 ${z}px Poppins`}while(Math.max(...L.map(q=>g.measureText(q).width))>890||z*L.length>210);L.forEach((q,i)=>g.fillText(q,485,946+(i-(L.length-1)/2)*z*1.02));
 g.fillStyle='#ffd91a';g.beginPath();g.arc(120,120,92,0,7);g.fill();g.lineWidth=12;g.strokeStyle='#111';g.stroke();g.fillStyle='#111';g.font='900 130px Poppins';g.fillText(k+1,120,128);return c};
const cover=(g,i,x,y,w,h,sx=0,sy=0,sw_=i.width,sh=i.height)=>{const k=Math.max(w/sw_,h/sh),a=w/k,b=h/k;g.drawImage(i,sx+(sw_-a)/2,sy+(sh-b)/2,a,b,x,y,w,h)};
const f1=g=>{g.fillStyle='#e8ecf6';g.fillRect(0,0,970,900);g.save();g.translate(500,470);g.rotate(-.05);g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=30;g.fillStyle='#fff';g.fillRect(-420,-290,840,600);g.shadowColor='transparent';g.drawImage(src[0],0,0,1405,830,-410,-250,820,484);g.setLineDash([26,18]);g.lineWidth=9;g.strokeStyle='#e0301e';g.beginPath();g.moveTo(-440,262);g.lineTo(440,262);g.stroke();g.restore();g.font='150px "Noto Color Emoji"';g.fillText('✂️',760,790)};
const f2=g=>{g.fillStyle='#fff';g.fillRect(0,0,970,900);cover(g,pc,30,30,910,790,20,3330,740,642)};
const f3=g=>{g.fillStyle='#efe7fb';g.fillRect(0,0,970,900);g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=30;g.fillRect(180,130,640,640);g.shadowColor='transparent';g.drawImage(P4[0],500-229,130,459,640);g.setLineDash([24,16]);g.lineWidth=9;g.strokeStyle='#8a2be2';g.strokeRect(180,130,640,640);g.setLineDash([])};
const fQ=g=>{g.filter='blur(26px) brightness(.55)';g.drawImage(iB,-20,-20,1010,900);g.filter='none';g.fillStyle='#ffd91a';g.font='900 640px Poppins';g.textAlign='center';g.textBaseline='middle';g.lineWidth=40;g.lineJoin='round';g.strokeStyle='#111';g.strokeText('?',500,460);g.fillText('?',500,460)};
const f4=g=>{cover(g,iB,30,30,910,790);g.fillStyle='#0b8f4d';g.beginPath();g.roundRect(500,600,420,200,40);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='900 150px Poppins';g.fillText('₹55',710,708)};
const cardG=new THREE.PlaneGeometry(CWd,CHt),cmat=c=>new THREE.MeshStandardMaterial({map:ctex(c),roughness:.55,alphaTest:.5,side:2,envMapIntensity:.5,emissive:0xffffff,emissiveMap:null,emissiveIntensity:0});
const mkCard=c=>{const m=new THREE.Mesh(cardG,cmat(c));m.castShadow=m.receiveShadow=true;H0.add(m);return m};
const HP=[[-1.02,-1.42],[1.02,-1.42],[-1.02,.78],[1.02,.78]];
const cards=[mkCard(cardC(0,f1,'LABEL CROP')),mkCard(cardC(1,f2,'PROFIT|CALCULATOR')),mkCard(cardC(2,f3,'PHOTO RESIZER')),mkCard(cardC(3,fQ,'SABSE|ZABARDAST','#222'))],card4=mkCard(cardC(3,f4,'LOW SHIPPING|PHOTO'));
const zeroN=paper(noteC('MAHINE KA KHARCHA','₹0','',  '#ffe94d','#0b7a3f'),3.7,2.28);H0.add(zeroN);
const coinG=new THREE.CylinderGeometry(.24,.24,.055,36),coins=[...Array(30)].map(()=>{const m=new THREE.Mesh(coinG,[cM,cF,cF]);m.castShadow=true;sc.add(m);return m});

/* ---------- station S: 40 sheets, then 10 ---------- */
const SX0=10,S0=station(SX0);
const pageM=src.map(i=>{const[c,g]=mk(1000,1414);g.fillStyle='#fff';g.fillRect(0,0,1000,1414);g.drawImage(i,0,0,1000,1414);return new THREE.MeshStandardMaterial({map:ctex(c),roughness:.85,side:2})});
const pgG=new THREE.PlaneGeometry(1.75,2.47),pages=[...Array(40)].map((_,i)=>{const m=new THREE.Mesh(pgG,pageM[i%4]);m.castShadow=m.receiveShadow=true;S0.add(m);return{m,x:(hash(i)-.5)*1.9,z:-.35+(hash(i+70)-.5)*2.6,r:(hash(i+33)-.5)*1.1,y:.012+i*.006}});
const a4m=(()=>{const[c,g]=mk(1520,1075);g.fillStyle='#fff';g.fillRect(0,0,1520,1075);g.drawImage(a4,0,0,1520,1075);g.strokeStyle='#e0301e';g.setLineDash([26,18]);g.lineWidth=7;g.beginPath();g.moveTo(760,0);g.lineTo(760,1075);g.moveTo(0,530);g.lineTo(1520,530);g.stroke();return paper(c,3.75,2.65)})();S0.add(a4m);
const under=[...Array(9)].map((_,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(3.75,2.65),new THREE.MeshStandardMaterial({color:0xf4f4f0,roughness:.9,side:2}));m.castShadow=m.receiveShadow=true;S0.add(m);return m});

/* ---------- station P: phone with the real tool pages ---------- */
const FX=20,ph=station(FX),body=new THREE.Mesh(new RoundedBoxGeometry(2.36,4.2,.2,6,.1),new THREE.MeshPhysicalMaterial({color:0x15161a,metalness:.6,roughness:.3,clearcoat:1}));body.castShadow=true;ph.add(body);
const SH=1428,[sc2,sg2]=mk(780,SH),st=ctex(sc2);let skey='';
function screen(im,y,tp=null,rings=[]){const key=[im.src,y.toFixed(1),tp?.[0].toFixed(3),rings.flat().map(v=>v.toFixed(2))].join();if(key===skey)return;skey=key;const g=sg2;g.save();g.clearRect(0,0,780,SH);g.beginPath();g.roundRect(0,0,780,SH,66);g.clip();g.fillStyle='#fff';g.fillRect(0,0,780,SH);
 g.drawImage(im,0,y,780,1323,0,105,780,1323);g.fillStyle='#fff';g.fillRect(0,0,780,105);g.fillStyle='#111';g.font='700 28px Poppins';g.fillText('9:41',50,62);g.fillStyle='#000';g.beginPath();g.roundRect(300,22,180,40,20);g.fill();
 if(tp&&tp[0]<1){g.fillStyle=`rgba(230,20,50,${.6*(1-tp[0])})`;g.beginPath();g.arc(tp[1],tp[2]-y+105,46+80*out(tp[0]),0,7);g.fill()}
 for(const[h,a,b,w,q,c]of rings)if(h>0){g.strokeStyle=['#0b9a55','#e01020'][c];g.lineWidth=13;const e=(1-h)*60;g.beginPath();g.roundRect(a-e,b-y+105-e,w+e*2,q+e*2,30);g.stroke()}
 g.restore();st.needsUpdate=true}
const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.22,2.22*SH/780),new THREE.MeshBasicMaterial({map:st,transparent:true,toneMapped:false}));scr.position.z=.103;ph.add(scr);

/* ---------- station G: 20 photos turn square together ---------- */
const GX=30,G0=station(GX);
const gph=[...Array(20)].map((_,i)=>{const im=P4[(i*3+Math.floor(i/4))%4],a=im.width/im.height,w=a>1?.96:.96*a,h=a>1?.96/a:.96;const mt=new THREE.MeshStandardMaterial({map:pTex(im),roughness:.5,side:2});const A=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mt),B=new THREE.Mesh(new THREE.PlaneGeometry(1,1),sqMat(im));[A,B].forEach(m=>{m.castShadow=m.receiveShadow=true;G0.add(m)});return{A,B,x:(i%4-1.5)*1.07,z:-2.55+Math.floor(i/4)*1.07,r:(hash(i+4)-.5)*.5,i}});
function pTex(im){im._t??=(()=>{const[c,g]=mk(im.width>>1,im.height>>1);g.drawImage(im,0,0,c.width,c.height);return ctex(c)})();return im._t}
function sqMat(im){im._s??=(()=>{const[c,g]=mk(600,600);g.fillStyle='#fff';g.fillRect(0,0,600,600);const k=560/Math.max(im.width,im.height);g.drawImage(im,300-im.width*k/2,300-im.height*k/2,im.width*k,im.height*k);g.strokeStyle='#8a2be2';g.lineWidth=14;g.strokeRect(7,7,586,586);return new THREE.MeshStandardMaterial({map:ctex(c),roughness:.5,side:2})})();return im._s}

/* ---------- station D: same jutti, two photos, two shipping charges ---------- */
const DX=40,D0=station(DX);
const phC=(im,t,col)=>{const[c,g]=mk(900,1040);g.fillStyle='#fff';g.fillRect(0,0,900,1040);cover(g,im,30,30,840,840);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.font='900 100px Poppins';g.fillText(t,450,958);return c};
const dA=paper(phC(iA,'PURANI PHOTO','#555'),1.98,2.29),dN=paper(phC(iB,'NAYI PHOTO','#0b7a3f'),1.98,2.29);D0.add(dA,dN);
const tagC=(p,bg,fg)=>{const[c,g]=mk(900,560);g.fillStyle=bg;g.beginPath();g.roundRect(0,0,900,560,60);g.fill();g.textAlign='center';g.fillStyle=fg==='#fff'?'#fff':'#111';g.font='900 110px Poppins';g.fillText('SHIPPING',450,145);g.fillStyle=fg;g.font='900 340px Poppins';g.fillText(p,450,470);return c};
const tA=paper(tagC('₹147','#ffd91a','#c5101a'),1.85,1.15,AO),tB=paper(tagC('₹55','#0b8f4d','#fff'),1.95,1.21,AO);D0.add(tA,tB);

/* ---------- cameras: [time, x,y,z, look x,y,z, roll, ease] ---------- */
const mkK=(s,k)=>{k.st=s;return k};
const hz=-.46;
const KH=mkK('H',[[-.6,.2,11.6,1.6,0,0,hz+.1,.12],[.40,.05,10.4,1.5,0,0,hz,.0,out],[at('m1',.34),0,10.1,1.5,0,0,hz,.0,lin],[at('m1',.56),-1.2,4.7,1.2,-1.0,0,-1.62,.07,io],[at('m1',.78),-1.15,4.5,1.0,-1.0,0,-1.62,.05,lin],[at('m1',.96),1.2,4.7,1.2,1.0,0,-1.62,-.07,io],[at('m1',1.14),1.15,4.5,1.0,1.0,0,-1.62,-.05,lin],[at('m1',1.32),-1.2,4.9,3.0,-1.0,0,.50,.07,io],[at('m1',1.48),-1.15,4.7,2.9,-1.0,0,.50,.05,lin],[at('m1',1.66),1.2,4.4,2.7,1.0,0,.50,-.07,io],[at('m1',2.06),1.1,3.9,2.4,1.0,0,.52,-.03,lin],[at('m1',2.30),0,9.7,1.1,0,0,hz,.0,io],[w1c,.05,9.2,1.0,0,0,hz,.0,lin]]);
const KG=mkK('H',[[gal,0,8.6,.8,0,0,hz,.0],[gal+.13,0,6.4,.8,0,0,-.2,-.18,out],[c2,.05,5.8,.7,0,0,-.2,-.24,lin]]);
const KZ=mkK('H',[[c2-.1,.4,4.6,2.6,0,0,-.2,.2],[zero,0,8.0,1.6,0,0,-.35,.0,out],[ch4-.05,0,8.7,1.3,0,0,-.2,.03,lin],[ch4+.26,1.4,3.6,3.2,1.02,0,.72,-.10,io],[c3,1.1,3.1,2.9,1.02,0,.74,.04,lin]]);
const KW=mkK('H',[[c3,1.1,3.1,2.9,1.02,0,.74,.04],[c3+.30,-.7,5.0,1.6,-.6,0,-1.0,-.08,io],[cA,-1.02,2.2,-.9,-1.02,0,-1.5,.0,inn]]);
const KA=mkK('P',[[cA-.1,FX-2.0,4.4,4.6,FX,.8,0,.22],[cA+.30,FX-.8,4.9,4.6,FX,1.0,.25,.05,out],[cP,FX-.2,4.4,4.0,FX,.95,.35,-.03,lin]]);
const KS=mkK('S',[[cS-.1,SX0-.7,3.6,4.2,SX0,0,-.1,.16],[s10-.08,SX0-.2,6.6,2.2,SX0,0,-.2,.02,out],[s10+.10,SX0,9.0,1.3,SX0,0,-.1,-.04,out],[cB,SX0+.1,8.2,1.3,SX0,0,-.1,.0,lin]]);
const KB=mkK('P',[[cB-.1,FX+2.4,3.6,4.2,FX,.9,.1,-.26],[cB+.34,FX+1.1,4.6,4.6,FX,1.0,.2,-.06,out],[rk-.05,FX+.7,4.5,4.4,FX,1.0,.25,-.02,lin],[res-.12,FX+.2,4.1,3.7,FX,1.0,.35,.02,io],[res+.14,FX,4.5,3.3,FX,1.05,.22,.05,out],[cC,FX-.1,4.2,3.1,FX,1.05,.22,.02,lin]]);
const KC=mkK('P',[[cC-.1,FX-1.7,6.4,2.9,FX,.8,0,.30],[cC+.32,FX-.5,6.1,3.4,FX,.9,.2,.05,out],[cG,FX+.1,5.2,3.3,FX,.95,.25,-.02,lin]]);
const KQ=mkK('G',[[cG-.1,GX-1.4,2.6,2.8,GX-.5,0,-.6,.18],[cG+.34,GX-.5,6.2,2.6,GX,0,-.35,.03,io],[fl0,GX,8.6,1.6,GX,0,-.30,.0,out],[fl0+.55,GX,9.9,1.3,GX,0,-.30,-.03,io],[c4,GX,9.5,1.2,GX,0,-.30,.0,lin]]);
const K4=mkK('H',[[c4-.1,2.4,4.2,3.8,1.02,0,.6,-.16],[c4+.26,1.2,3.4,2.9,1.02,0,.74,.04,out],[cD,1.05,2.4,2.0,1.02,0,.72,-.05,io]]);
const KD=mkK('D',[[cD-.1,DX-1.9,3.0,2.6,DX-1.0,0,-.7,.20],[cD+.24,DX-1.1,4.0,1.7,DX-1.0,0,-.7,.03,out],[dB-.03,DX-1.0,4.2,1.6,DX-.9,0,-.6,.0,lin],[dB+.26,DX+.1,8.2,1.6,DX,0,-.15,-.03,io],[t147-.10,DX,7.9,1.6,DX,0,-.15,.0,lin],[t147+.14,DX-.95,5.4,2.0,DX-.9,0,.15,.06,out],[t55-.22,DX-.85,5.0,1.9,DX-.85,0,.2,.04,lin],[t55+.02,DX+.9,5.0,2.0,DX+.9,0,.2,-.07,io],[t55+.22,DX+.8,5.2,2.0,DX+.85,0,.2,-.05,lin],[t55+.46,DX+.05,8.5,1.5,DX,0,-.12,.0,io],[cW+.1,DX,8.3,1.5,DX,0,-.12,.0,lin]]);
const KF=mkK('H',[[cFr-.1,.2,4.4,4.0,1.02,0,.5,.18],[cFr+.26,1.0,3.5,2.6,1.02,0,.70,.02,out],[cE,1.02,3.7,2.3,1.02,0,.72,-.02,lin]]);
const KE=mkK('H',[[cE,1.02,3.7,2.3,1.02,0,.72,-.02],[cE+.34,.0,9.9,1.2,0,0,hz-.1,.03,io],[cT,0,9.2,1.2,0,0,hz-.1,.0,lin]]);
const KL=mkK('H',KH.map(k=>[k[0]+fin,...k.slice(1)]));
const scenes=[[0,KH],[w1c,'woman'],[gal,KG],[c2,KZ],[c3,KW],[cA,KA],[cP,'paper'],[cS,KS],[cB,KB],[cC,KC],[cG,KQ],[c4,K4],[cD,KD],[cW,'wow'],[cFr,KF],[cE,KE],[cT,'type'],[c13,KL]];
const scn=t=>{let i=0;while(i<scenes.length-1&&t>=scenes[i+1][0])i++;return i};
const shocks=[[at('m1',.56),.07],[at('m1',.96),.07],[at('m1',1.32),.07],[at('m1',1.66),.09],[at('m1',2.3),.08],[.10,.12],[.22,.12],[gal,.22],[zero,.26],[ch4+.24,.10],[cA+.3,.06],[tap,.08],[s10,.26],[cB+.3,.06],[res,.18],[cG+.3,.05],[fl0+.5,.14],[c4+.24,.12],[dB+.2,.10],[t147,.18],[t55,.28],[fl4+.22,.16],[cE+.32,.08],[sv,.06]];
const TR=[[w1c,.14,'glitch'],[c2,.24,'spin'],[cA,.24,'zoom'],[cP,.18,'whipU'],[cS,.20,'whipL'],[cB,.28,'wipe'],[cC,.24,'spin'],[cG,.22,'zoom'],[c4,.24,'whipL'],[cD,.24,'whipU'],[cW,.14,'glitch'],[cFr,.22,'zoom'],[cT,.20,'whipL'],[c13,.26,'whipU']];
const boom=(t,T,x,y,z)=>coins.forEach((m,i)=>{const d=t-T;m.visible=d>0&&d<1.2;if(!m.visible)return;const a=hash(i*3.1)*6.283,sp=1.4+hash(i+5)*4;m.position.set(x+Math.cos(a)*(sp*d+.9),Math.max(.04,y+(4.5+hash(i+9)*3.5)*d-6.5*d*d),z+Math.sin(a)*(sp*d+.9));m.rotation.set(d*9*(hash(i)-.3),a,d*8*(hash(i+2)-.4))});
const rk0=[96,1800,588,170],PR=[40,3340,700,630];
function world(t,i){const K=scenes[i][1],s=K.st;if(K===KL)t-=fin;
 H0.visible=s==='H';S0.visible=s==='S';ph.visible=s==='P';G0.visible=s==='G';D0.visible=s==='D';coins.forEach(m=>m.visible=false);
 if(s==='H'){const e=K===KG?.42*out(pr(t,gal,c2)):0,late=t>=cFr;const f=late?pr(t,fl4,fl4+.24):0;
  [...cards,card4].forEach((m,k)=>{const j=Math.min(k,3),[x,z]=HP[j],T=-.12+j*.10,p=pr(t,T-.20,T),l=t>T?Math.exp(-(t-T)*12)*Math.cos((t-T)*30)*.05:0;const four=j===3&&!late,wob=four&&(t>ch4&&t<c3||K===K4)?Math.sin(t*46)*.045:0;
   flat(m,x+e*(x>0?1.1:-1.1)*pr(1,0,1),.03+j*.004+(1-p*p)*4+e*1.4,z+e*(z>0?1.0:-1.0),(j%2?-.02:.025)+wob+(1-p)*.8+e*(j-1.5)*.5,l+e*(z>0?.5:-.5),e*(x>0?.5:-.5));
   m.visible=k===4?late&&f>=.5:k===3?!(late&&f>=.5):true;if(j===3&&late){const a=Math.sin(f*Math.PI);m.position.y+=a*1.0;m.rotation.y+=(f<.5?1:-1)*a*1.5}
   if(j===3){const q=wob?1.06:1;m.scale.setScalar(q)}});
  const p=pr(t,zero-.18,zero),z=t>=zero-.18&&t<ch4+.16;zeroN.visible=z;if(z){const l=t>zero?Math.exp(-(t-zero)*10)*Math.cos((t-zero)*28)*.06:0,g=inn(pr(t,ch4-.06,ch4+.16));flat(zeroN,-g*5,.12+(1-p*p)*4.4+g*1.4,-.2,lerp(-.7,-.05,p)+l+g,(1-p)*.8);if(t>zero)boom(t,zero,0,.4,-.2)}}
 if(s==='S'){pages.forEach((q,k)=>{const T=cS+.02+k*.012,p=pr(t,T-.18,T),g=inn(pr(t,s10-.16,s10+.06));flat(q.m,q.x+(q.x>0?1:-1)*g*5,q.y+(1-p*p)*3+g*.8,q.z-g*1.5,q.r+(1-p)*1.5+g*2,(1-p)*.7);q.m.visible=p>0&&g<1});
  const p=pr(t,s10-.18,s10),l=t>s10?Math.exp(-(t-s10)*10)*Math.cos((t-s10)*28)*.05:0;a4m.visible=p>0;flat(a4m,0,.14+(1-p*p)*4.6,-.1,lerp(.8,-.03,p)+l,(1-p)*-.8);under.forEach((m,k)=>{m.visible=p>=1;flat(m,(hash(k)-.5)*.14,.02+k*.010,-.1+(hash(k+5)-.5)*.12,(hash(k+9)-.5)*.07)})}
 if(s==='P'){const c=K===KA?cA:K===KB?cB:cC,d=K===KB?-1:1,p=out(pr(t,c-.05,c+.32));ph.position.set(FX,1.1+(1-p)*1.4,.1);ph.rotation.set(-Math.PI/2+(K===KC?.32:.45),(1-p)*-2.2*d+.05*Math.sin(t*3),lerp(-.5*d,.03,p));
  if(K===KA)screen(lc,lerp(1650,1880,io(pr(t,cA,tap-.02)))+lerp(0,1180,io(pr(t,tap+.14,tap+.40))),t>=tap?[(t-tap)/.4,390,2889]:null,[[out(pr(t,tap+.30,tap+.42)),30,3170,350,240,0]]);
  if(K===KB)screen(pc,lerp(0,1500,io(pr(t,cB+.25,rk-.35)))+lerp(0,1500,io(pr(t,rk+.12,res))),null,[[out(pr(t,rk-.18,rk-.04)),66,1880,650,130,1],[out(pr(t,rk-.06,rk+.08)),66,2128,650,130,1],[out(pr(t,res-.02,res+.12)),...PR,0]]);
  if(K===KC)screen(rz,lerp(900,4650,io(pr(t,cC+.22,cG+.05))));}
 if(s==='G')gph.forEach(q=>{const T=cG-.02+q.i*.016,p=pr(t,T-.18,T),F=fl0+q.i*.026,f=pr(t,F,F+.20),a=Math.sin(f*Math.PI),y=.03+q.i*.001+(1-p*p)*3+a*.6;flat(q.A,q.x+(hash(q.i)-.5)*.18*(1-f),y,q.z,q.r*(1-f)+(1-p),a*1.5);flat(q.B,q.x,y,q.z,q.r*(1-f),-a*1.5);q.A.visible=p>0&&f<.5;q.B.visible=f>=.5});
 if(s==='D'){flat(dA,-1.03,.03,-.85,.04);const p=pr(t,dB-.14,dB+.08),l=t>dB+.08?Math.exp(-(t-dB-.08)*10)*Math.cos((t-dB)*28)*.05:0;dN.visible=p>0;flat(dN,1.03+(1-p)*2.6,.04+(1-p*p)*2.6,-.85,lerp(-1.4,-.035,p)+l,(1-p)*-.7);
  const tg=(m,T,x,r)=>{const p=pr(t,T-.16,T),l=t>T?Math.exp(-(t-T)*10)*Math.cos((t-T)*30)*.07:0;m.visible=p>0;flat(m,x,.09+(1-p*p)*4,.95,lerp(r*9,r,p)+l,(1-p)*.8)};tg(tA,t147,-1.0,.06);tg(tB,t55,1.0,-.06);if(t>t55)boom(t,t55,DX+1,.4,.9)}
}
/* ---------- captions ---------- */
const C=[];const cap=(n,arr,e=.05,y=1420)=>arr.forEach(([o,txt],i)=>C.push({s:at(n,o)-.05,e:i<arr.length-1?at(n,arr[i+1][0])-.05:end(n)+e,txt,y,f:n[0]==='w'}));
cap('w1',[[0,'*₹1000?*']]);cap('w2',[[0,'*DIKHAO!*']]);
cap('w3',[[0,'aur *CHAUTHA?*']]);cap('w4',[[0,'*BAAP RE!*'],[.58,'*FREE* mein?']]);
C.sort((a,b)=>a.s-b.s);

const seq=async(d,n)=>{const a=[];for(let i=1;i<=n;i++)a.push(await img(`foot/${d}/${String(i).padStart(3,'0')}.jpg`));return a};
function pose(t,K){let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1],e=(b[8]||io)(cl((t-a[0])/(b[0]-a[0])));const v=[];for(let k=1;k<8;k++)v.push(lerp(a[k],b[k],e));
 const n=(f,s)=>Math.sin(t*f+s)+.5*Math.sin(t*f*2.3+s*2);v[0]+=n(2.1,1)*.016;v[1]+=n(1.7,2)*.012;v[3]+=n(1.9,4)*.012;v[5]+=n(2.4,5)*.012;v[6]+=n(1.3,3)*.004;
 for(const[s,m]of shocks)if(t>=s){const d=t-s,q=m*Math.exp(-d*9);v[0]+=q*Math.sin(d*75);v[3]+=q*Math.cos(d*68);v[5]+=q*Math.sin(d*83);v[6]+=q*.35*Math.sin(d*60)}return v}
function setCam(t,K){const v=pose(t,K);cam.position.set(v[0],v[1],v[2]);cam.up.set(0,1,-1).normalize();cam.lookAt(v[3],v[4],v[5]);cam.rotateZ(v[6]);sun.target.position.set(v[3],0,v[5]);sun.position.set(v[3]-5.4,6.8,v[5]-3.0)}
const flat=(m,x,y,z,r=0,tx_=0,ty_=0)=>{m.position.set(x,y,z);m.rotation.set(-Math.PI/2+tx_,ty_,r)};
const o=document.getElementById('o'),G=o.getContext('2d');
const grain=[0,1,2,3].map(()=>{const[c,g]=mk(270,480);const d=g.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=16}g.putImageData(d,0,0);return c});
const vig=(()=>{const[c,g]=mk(W,H);const r=g.createRadialGradient(W/2,H/2,H*.33,W/2,H/2,H*.64);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(0,0,0,.40)');g.fillStyle=r;g.fillRect(0,0,W,H);return c})();
function words(txt){const a=[];txt.split('*').forEach((s,i)=>s.trim().split(/\s+/).filter(Boolean).forEach(x=>a.push([x,i%2])));return a}
function rich(txt,y,size,sc,f){if(sc<=0)return;G.save();G.translate(W/2,y);G.scale(sc,sc);G.textAlign='left';G.textBaseline='middle';G.font=`900 ${size}px Poppins`;G.lineJoin='round';
 const ws=words(txt),sp=size*.26;const lines=[[]];let x=0;for(const q of ws){const wd=G.measureText(q[0]).width;if(x+wd>900&&x){lines.push([]);x=0}lines.at(-1).push([...q,wd]);x+=wd+sp}
 lines.forEach((l,j)=>{const tw=l.reduce((a,q)=>a+q[2]+sp,-sp);let px=-tw/2,py=(j-(lines.length-1)/2)*size*1.14;for(const q of l){G.lineWidth=size*.24;G.strokeStyle='#0b0b0d';G.shadowColor='rgba(0,0,0,.5)';G.shadowBlur=18;G.shadowOffsetY=6;G.strokeText(q[0],px,py);G.shadowColor='transparent';G.fillStyle=q[1]?'#ffd91a':f?'#ffd3e4':'#fff';G.fillText(q[0],px,py);px+=q[2]+sp}});G.restore()}
const pop=(t,s,d=.16)=>back(pr(t,s,s+d));
function clip(a,i,z,cy=.45){G.save();G.translate(W/2,H*cy);G.scale(z,z);G.drawImage(a[cl(Math.round(i),0,a.length-1)],-W/2,-H*cy,W,H);G.restore()}
const[ca,ga]=mk(W,H),[cb,gb]=mk(W,H);let caKey=-1;const[cs,gs]=mk(W,H);
const sheetC=(()=>{const[c,g]=mk(1500,2120);g.fillStyle='#fff';g.fillRect(0,0,1500,2120);g.drawImage(src[0],0,0,1500,2120);return c})();const CUTY=900;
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

const note=(s,y,a=1)=>{G.save();G.globalAlpha=a;G.font='700 38px Poppins';G.textAlign='center';G.textBaseline='alphabetic';const w=G.measureText(s).width+56;G.fillStyle='rgba(10,10,12,.82)';G.beginPath();G.roundRect(W/2-w/2,y-46,w,66,33);G.fill();G.fillStyle='#fff';G.fillText(s,W/2,y);G.restore()};
const ttl=(t,a,b,x,y,z,k=.8)=>{if(t>=a&&t<b)rich(x,y,z,1+k*Math.exp(-(t-a)*15))};
const hookK=t=>{rich('*4 TOOLS*',290,150,1);rich('har Meesho seller ke liye',412,62,1);const k=at('m1',2.10);if(t>k)rich('kharcha *KITNA?*',1440,104,1+.7*Math.exp(-(t-k)*15))};
const badge=(t,a,b,n,name,col,sub)=>{if(t<a||t>=b)return;const k=pop(t,a,.18);G.save();G.translate(W/2,300);G.scale(k,k);let z=84;G.font=`900 ${z}px Poppins`;while(G.measureText(name).width>650){z-=2;G.font=`900 ${z}px Poppins`}const w=G.measureText(name).width,tw=w+190;G.shadowColor='rgba(0,0,0,.5)';G.shadowBlur=30;G.fillStyle=col;G.beginPath();G.roundRect(-tw/2,-74,tw,148,74);G.fill();G.shadowColor='transparent';G.lineWidth=8;G.strokeStyle='#fff';G.stroke();G.fillStyle='#ffd91a';G.beginPath();G.arc(-tw/2+74,0,58,0,7);G.fill();G.fillStyle='#111';G.textAlign='center';G.textBaseline='middle';G.font='900 88px Poppins';G.fillText(n,-tw/2+74,6);G.fillStyle='#fff';G.textAlign='left';G.font=`900 ${z}px Poppins`;G.fillText(name,-tw/2+150,6);G.restore();if(sub)note(sub,425,pr(t,a+.1,a+.2))};
function icon(t){ // save, then send
 const k=pop(t,sv,.2);if(k<=0)return;const sq=t<snd?1:0;
 G.save();G.translate(sq?W/2:W/2-120,436);const q=(sq?.72:.62)*k;G.scale(q,q);G.shadowColor='rgba(0,0,0,.6)';G.shadowBlur=36;G.fillStyle='#ffd91a';G.strokeStyle='#111';G.lineWidth=14;G.lineJoin='round';G.beginPath();G.moveTo(-72,-110);G.lineTo(72,-110);G.lineTo(72,110);G.lineTo(0,48);G.lineTo(-72,110);G.closePath();G.fill();G.shadowColor='transparent';G.stroke();G.restore();
 if(!sq){const p=pop(t,snd,.22);G.save();G.translate(W/2+110,436);G.scale(p*.62,p*.62);G.rotate(-.12);G.shadowColor='rgba(0,0,0,.6)';G.shadowBlur=36;G.fillStyle='#fff';G.strokeStyle='#111';G.lineWidth=14;G.lineJoin='round';G.beginPath();G.moveTo(-125,-55);G.lineTo(130,-85);G.lineTo(20,115);G.lineTo(-22,20);G.closePath();G.fill();G.shadowColor='transparent';G.stroke();G.beginPath();G.moveTo(-22,20);G.lineTo(130,-85);G.stroke();G.restore()}}
function bubble(t){const k=pop(t,cT+.16,.2);G.save();G.translate(W/2,1180);G.scale(k,k);G.shadowColor='rgba(0,0,0,.45)';G.shadowBlur=40;G.fillStyle='#fff';G.beginPath();G.roundRect(-400,-95,800,190,95);G.fill();G.shadowColor='transparent';G.textBaseline='middle';G.textAlign='center';const n=Math.round(cl((t-ty)/.24)*4);G.font=n?'900 120px Poppins':'700 54px Poppins';G.fillStyle=n?'#1E3A8A':'#9aa3b2';G.fillText(n?'LINK'.slice(0,n):'Comment...',0,6);G.restore()}
function overlay(t){G.globalAlpha=1;
 if(t>=gal&&t<c2){G.globalCompositeOperation='multiply';G.fillStyle='rgba(255,40,40,.75)';G.fillRect(0,0,W,H);G.globalCompositeOperation='source-over'}
 G.drawImage(vig,0,0);G.globalCompositeOperation='overlay';G.drawImage(grain[Math.floor(t*30)%4],0,0,W,H);G.globalCompositeOperation='source-over';
 if(t<w1c)hookK(t);if(t>=c13+.14)hookK(t-fin);
 if(t>=gal&&t<c2){const d=t-gal;G.save();G.translate(W/2,820);G.rotate(-.09);G.translate(-W/2,-820);rich('*GALAT!*',820,218,(1+1.6*Math.exp(-d*20))*(1+.10*d));G.restore()}
 ttl(t,zero,ch4,'*ZERO!*',330,190,1.2);if(t>=zero+.1&&t<ch4)note('3 bilkul free · No. 4 mein 1 product free',1440,pr(t,zero+.1,zero+.2));
 ttl(t,ch4+.06,c3,'No. 4 *SABSE ZABARDAST*',330,92);
 badge(t,cA+.12,cB+.10,1,'LABEL CROP',COL[0]);ttl(t,cP+.08,s10-.02,'*40* LABEL',1400,130);ttl(t,s10,cB+.06,'sirf *10 PAGE*',1430,124,1.1);
 badge(t,cB+.18,cC+.06,2,'PROFIT CALCULATOR',COL[1]);ttl(t,rk-.10,res-.02,'*RETURN* kaatkar',1440,100);ttl(t,res,cC+.05,'*ASLI* kamai',1440,124,1.1);if(t>=res&&t<cC+.05)note('example · har delivered order par',425,pr(t,res,res+.1));
 badge(t,cC+.14,c4+.06,3,'PHOTO RESIZER',COL[2]);ttl(t,cG+.10,fl0+.42,'*20 PHOTO*',1440,130);ttl(t,fl0+.42,c4+.05,'sab *CHAUKOR!*',1440,98,1);
 badge(t,cD+.12,cW,4,'LOW SHIPPING PHOTO',COL[3]);ttl(t,dB+.02,t147-.05,'photo *BADLI*',1440,112);if(t>=t147&&t<cW)note('hamare panel ka example · har product alag',425,pr(t,t147,t147+.1));
 if(t>=fl4+.12&&t<cE+.06){rich('*1 PRODUCT* FREE',330,108,1+.3*Math.exp(-(t-fl4-.12)*15));note('phir paid · free account chahiye',440,pr(t,fl4+.2,fl4+.3))}
 if(t>=cE+.1&&t<cT){icon(t);const s=t<snd;rich(s?'*SAVE* kar lo!':'dost ko *BHEJO!*',272,s?130:108,1+.7*Math.exp(-(t-(s?sv:snd))*15))}
 for(const c of C)if(t>=c.s&&t<c.e){const n=c.txt.replace(/\*/g,'').length;rich(c.txt,c.y,n<9?168:n<13?138:104,.78+.22*pop(t,c.s,.12),c.f)}
 if(t>=cT+.12&&t<c13+.1){rich('*LINK* chahiye?',330,112,pop(t,cT+.12));note('comment karo · ya bio mein link hai',440,pr(t,cT+.3,cT+.45));bubble(t)}
 const fl=(s,d,a,c='255,255,255')=>{if(t>=s&&t<s+d){G.fillStyle=`rgba(${c},${a*(1-(t-s)/d)})`;G.fillRect(0,0,W,H)}};fl(gal,.14,.8);fl(zero,.14,.8);fl(s10,.12,.6);fl(res,.10,.45);fl(t147,.08,.35);fl(t55,.14,.8);fl(fl4+.12,.10,.5);
}
const [woman,wow,paperF,type]=await Promise.all([seq('woman',60),seq('wow',66),seq('paper',82),seq('type',51)]);
function base(t,i,n=1){const k=scenes[i][1],z=t=>1.02+.13*t+.45*Math.exp(-t*13);
 if(k==='woman'){const d=t-w1c;return clip(woman,d*22,z(d)+(d>.42?.16*(1-Math.exp(-(d-.42)*20)):0),.38)}
 if(k==='wow'){const d=t-cW;return clip(wow,d*30,z(d)+(d>.55?.18*(1-Math.exp(-(d-.55)*20)):0),.36)}
 if(k==='paper'){const d=t-cP;return clip(paperF,d*48,1.02+.08*d+.4*Math.exp(-d*14),.3)}
 if(k==='type'){const d=t-cT;return clip(type,d*32,1.04+.10*d+.4*Math.exp(-d*12),.4)}
 for(let j=0;j<n;j++){const q=t+j/n/60;setCam(q,k);world(q,i);ren.render(sc,cam);G.globalAlpha=1/(j+1);G.drawImage(ren.domElement,0,0)}G.globalAlpha=1}
const HIT=[.02,zero,s10,res,fl0+.1,t147,t55,dB,fl4+.1];
window.frame=(t,blur=true)=>{t=cl(t,0,fin-.001);G.globalAlpha=1;const tr=TR.find(q=>t>=q[0]&&t<q[0]+q[1]);if(tr)trans(t,tr);else{const i=scn(t),K=scenes[i][1];let n=1;if(blur&&Array.isArray(K)){const a=pose(t,K),b=pose(t+1/60,K);const mv=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])+Math.hypot(a[3]-b[3],a[5]-b[5])+Math.abs(a[6]-b[6])*3;n=mv>.3?6:mv>.1?4:mv>.045?3:1;if(n<3&&HIT.some(h=>t>h-.2&&t<h+.35))n=3}base(t,i,n)}overlay(t);return o.toDataURL('image/jpeg',.93)};
window.meta={total:fin,w1c,gal,c2,zero,ch4,c3,cA,tap,cP,cS,s10,cB,rk,res,cC,cG,fl0,c4,cD,dB,t147,t55,cW,cFr,fl4,cE,sv,snd,cT,ty,c13};window.ready=1;
