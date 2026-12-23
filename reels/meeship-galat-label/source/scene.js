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
const sw=at('m1',.72),s1=at('w1',.74),gal=at('m2',.02),c2=at('n2',-.10),s2=at('n2',.26),tg=[at('n2',.52),at('n2',.76)],big=at('n2',1.04),c3=at('w2',-.05),c4=at('a1',-.08),c5=at('a1',1.88),c6=at('w3',-.05),c7=at('m4',-.06),c9=at('c5',-.10),tap=at('c5',.62),c10=at('m6',-.05),mv=at('m6',.12),k1=at('m6',.42),k2=at('m6',1.62),c11=at('w5',-.05),cut=at('m7',.02),c12=at('m8',-.10),ty=at('m8',1.50),fin=TL.END,c13=fin-.34;
const D=.012;
const emo=(g,e,x,y,s)=>{g.save();g.font=`${s}px "Noto Color Emoji"`;g.textAlign='center';g.textBaseline='middle';g.fillText(e,x,y);g.restore()};
const P={K:['👗','KURTI','#ef4f9b'],S:['🥻','SAREE','#f5a524'],J:['👡','JUTTI','#3a6df0']};
function labelC(k,n){const[c,g]=mk(760,900);g.fillStyle='#fdfdfb';g.fillRect(0,0,760,900);g.strokeStyle='#161616';g.lineWidth=9;g.strokeRect(22,22,716,856);g.fillStyle='#161616';
 g.fillStyle=P[k][2];g.fillRect(27,27,706,250);emo(g,P[k][0],150,158,190);g.fillStyle='#fff';g.font='900 132px Poppins';g.textBaseline='middle';g.fillText(P[k][1],262,166,455);g.textBaseline='alphabetic';g.fillStyle='#161616';
 g.fillRect(27,277,706,7);g.font='700 40px Poppins';g.fillText('SHIP TO',58,340);for(let i=0;i<4;i++){g.fillStyle='#9d9d9d';g.fillRect(58,366+i*36,200+R()*150,16)}g.fillStyle='#161616';
 const q=13;for(let a=0;a<17;a++)for(let b=0;b<17;b++){const f=(a<5&&b<5)||(a>11&&b<5)||(a<5&&b>11);const v=f?((a%12===0||a%12===4||b%12===0||b%12===4||((a%12)==2&&(b%12)==2))):R()>.5;if(v)g.fillRect(478+a*q,312+b*q,q,q)}
 g.fillRect(27,560,706,7);let x=58;while(x<690){const w=3+Math.floor(R()*10);g.fillRect(x,600,w,170);x+=w+3+Math.floor(R()*9)}g.font='700 42px Poppins';g.fillText('SAMPLE '+(1001+n),58,836);return c}

/* ---------- station A: two parcels ---------- */
const A0=new THREE.Group();sc.add(A0);const PW=2.5,PD=1.72;
function bagTex(k){const[c,g]=mk(1500,1032);g.fillStyle=k=='K'?'#f7b6d2':'#ffd58a';g.fillRect(0,0,1500,1032);g.fillStyle='rgba(90,40,90,.18)';g.fillRect(0,0,1500,84);g.fillStyle='rgba(0,0,0,.12)';for(let x=0;x<1500;x+=18)g.fillRect(x,84,9,4);
 g.fillStyle='rgba(255,255,255,.94)';g.beginPath();g.arc(400,520,262,0,7);g.fill();emo(g,P[k][0],400,500,330);g.fillStyle='#1a1a1e';g.textAlign='center';g.font='900 96px Poppins';g.fillText(P[k][1],400,892);return c}
function pillow(i){const g=new THREE.PlaneGeometry(PW,PD,120,84);g.rotateX(-Math.PI/2);const p=g.attributes.position,h=.36;
 for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),u=Math.abs(x/(PW/2)),v=Math.abs(z/(PD/2)),m=(1-u**5)*(1-v**4),X=x*.6,Z=z*.6;
  const cr=(vn(X*5+i*9,Z*5)-.5)*.10+(vn(X*13+i*5,Z*11)-.5)*.04+Math.abs(vn(X*3+Z*4+i,Z*2-X*3)-.5)*.06;
  p.setY(k,.02+h*m+cr*(m*.6+.15)+Math.sin(X*42+i)*.012*(v>.85?1:0)+Math.sin(Z*38)*.012*(u>.9?1:0));p.setX(k,x*(1-.03*vn(Z*4,i)*u));p.setZ(k,z*(1-.05*vn(X*4,i+5)*v))}g.computeVertexNormals();return g}
const stampImg=(()=>{const[c,g]=mk(800,330);g.translate(400,165);g.strokeStyle=g.fillStyle='#d3121c';g.lineWidth=16;g.strokeRect(-370,-135,740,270);g.lineWidth=5;g.strokeRect(-345,-110,690,220);g.font='900 158px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText('RETURN',0,10,660);g.globalCompositeOperation='destination-out';for(let k=0;k<900;k++){g.globalAlpha=R()*.8;g.beginPath();g.arc((R()-.5)*760,(R()-.5)*300,R()*4,0,7);g.fill()}return c})();
const paper=(c,w,h,extra={})=>{const g=new THREE.PlaneGeometry(w,h,14,14);const p=g.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k)/w*2,y=p.getY(k)/h*2;p.setZ(k,.025*x*x+.02*Math.max(0,x*y))}g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:ctex(c),roughness:.85,side:2,...extra}));m.castShadow=m.receiveShadow=true;return m};
const PZ=[-1.02,1.02];
const parcels=['K','S'].map((k,i)=>{const gr=new THREE.Group(),m=new THREE.Mesh(pillow(i),new THREE.MeshPhysicalMaterial({map:ctex(bagTex(k)),roughness:.42,clearcoat:.35,clearcoatRoughness:.35,side:2}));m.castShadow=m.receiveShadow=true;
 const st=new THREE.Mesh(new THREE.PlaneGeometry(2.25,.93),new THREE.MeshStandardMaterial({map:ctex(stampImg),transparent:true,roughness:.8,depthTest:false}));st.rotation.set(-Math.PI/2,0,i?-.16:.2);st.position.set(-.05,.62,.05);st.renderOrder=8;gr.add(m,st);gr.userData={m,st};A0.add(gr);return gr});
const slabs=['K','S'].map((k,i)=>{const m=paper(labelC(k,i),1.0,1.18,{polygonOffset:true,polygonOffsetFactor:-2});m.renderOrder=3;A0.add(m);return m});
const ringC=(()=>{const[c,g]=mk(512,600);g.strokeStyle='#e01020';g.lineWidth=34;g.lineCap='round';g.beginPath();g.ellipse(256,300,215,262,.06,-1.9,4.75);g.stroke();return ctex(c)})();
const rings=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.45,1.7),new THREE.MeshBasicMaterial({map:ringC,transparent:true,depthTest:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.renderOrder=7;A0.add(m);return m});
const tagTex=(()=>{const[c,g]=mk(560,300);g.fillStyle='#ffe94d';g.fillRect(0,0,560,300);g.fillStyle='#c5101a';g.font='700 190px Kalam';g.textAlign='center';g.fillText('–₹175',280,212);return ctex(c)})();
const tags=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.8),new THREE.MeshStandardMaterial({map:tagTex,roughness:.85,side:2,transparent:true,depthTest:false}));m.renderOrder=9;A0.add(m);return m});
const coinT=(()=>{const[c,g]=mk(256,256);g.fillStyle='#e7b93c';g.fillRect(0,0,256,256);g.strokeStyle='#9a6d12';g.lineWidth=10;g.beginPath();g.arc(128,128,110,0,7);g.stroke();g.fillStyle='#7a520a';g.font='900 150px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText('₹',128,138);return ctex(c)})();
const cM=new THREE.MeshStandardMaterial({color:0xe9b741,metalness:1,roughness:.3}),cF=new THREE.MeshStandardMaterial({map:coinT,metalness:.75,roughness:.34});
const coins=[...Array(26)].map(()=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.26,.26,.06,40),[cM,cF,cF]);m.castShadow=true;A0.add(m);return m});

/* ---------- station B: ordered vs got ---------- */
const BX=10,B0=new THREE.Group();B0.position.x=BX;sc.add(B0);
const card=(o,gn)=>{const[c,g]=mk(1300,760);g.fillStyle='#fbf7ea';g.fillRect(0,0,1300,760);for(let k=0;k<3000;k++){g.fillStyle=`rgba(120,95,50,${R()*.05})`;g.fillRect(R()*1300,R()*760,R()*4,R()*3)}g.textAlign='center';g.font='900 84px Poppins';g.fillStyle='#1c37a6';g.fillText('MANGAYA',325,122);g.fillStyle='#d0131d';g.fillText('MILA',975,122);
 emo(g,P[o][0],325,360,300);emo(g,P[gn][0],975,360,300);g.font='900 100px Poppins';g.fillStyle='#1a1a1e';g.fillText(P[o][1],325,680);g.fillText(P[gn][1],975,680);g.strokeStyle='#bbb29a';g.lineWidth=6;g.setLineDash([24,18]);g.beginPath();g.moveTo(650,50);g.lineTo(650,710);g.stroke();return c};
const cards=[card('K','S'),card('S','K')].map((c,i)=>{const m=paper(c,3.5,2.05);B0.add(m);return m});
const crossT=(()=>{const[c,g]=mk(512,512);g.strokeStyle='#e01020';g.lineWidth=76;g.lineCap='round';g.beginPath();g.moveTo(80,90);g.lineTo(432,430);g.moveTo(436,76);g.lineTo(84,440);g.stroke();return ctex(c)})();
const cross=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.45,1.45),new THREE.MeshBasicMaterial({map:crossT,transparent:true,depthTest:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.renderOrder=7;B0.add(m);return m});

/* ---------- station C: nine labels ---------- */
const CX=20,C0=new THREE.Group();C0.position.x=CX;sc.add(C0);
const ord='KSKJSJSJK'.split(''),dst=ord.map((k,i)=>({k,i})).sort((a,b)=>'JKS'.indexOf(a.k)-'JKS'.indexOf(b.k)||a.i-b.i);
const LW=1.12,LH=1.33,gx=i=>(i%3-1)*1.24,gz=i=>(Math.floor(i/3)-1)*1.5;
const sheets=ord.map((k,i)=>{const m=paper(labelC(k,i+2),LW,LH);C0.add(m);return{m,k,i,j:dst.findIndex(d=>d.i==i),r:(hash(i+4)-.5)*.42,ox:(hash(i+20)-.5)*.16,oz:(hash(i+31)-.5)*.16}});
const rowM=[0,1,2].map(r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(3.86,1.5),new THREE.MeshBasicMaterial({color:0x12b76a,transparent:true,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.set(0,.012,(r-1)*1.5);C0.add(m);return m});

/* ---------- station D: phone ---------- */
const FX=30,ph=new THREE.Group();sc.add(ph);
const body=new THREE.Mesh(new RoundedBoxGeometry(2.36,4.2,.2,6,.1),new THREE.MeshPhysicalMaterial({color:0x15161a,metalness:.6,roughness:.3,clearcoat:1}));body.castShadow=true;ph.add(body);
const T01=[await img('tex/t0.png'),await img('tex/t1.png')],SH=1428;
const[sc2,sg2]=mk(780,SH),st=ctex(sc2);let skey='';
function screen(k,tp,mode=0,typ=0){const key=[k,tp?.toFixed(2),mode,typ].join();if(key===skey)return;skey=key;const g=sg2;g.save();g.clearRect(0,0,780,SH);g.beginPath();g.roundRect(0,0,780,SH,66);g.clip();g.fillStyle='#f8fafc';g.fillRect(0,0,780,SH);
 g.drawImage(T01[k],0,150,780,780*1638/966);g.fillStyle='#f8fafc';g.fillRect(0,1152,780,300);g.fillStyle='#64748B';g.font='700 40px Poppins';g.textAlign='center';g.fillText('meeship.in',390,1240);g.textAlign='left';g.fillStyle='#fff';g.fillRect(0,0,780,150);g.fillStyle='#1E3A8A';g.font='800 46px Poppins';g.fillText('Free Label Tool',40,120);g.fillStyle='#111';g.font='700 28px Poppins';g.fillText('9:41',50,46);g.fillStyle='#000';g.beginPath();g.roundRect(300,16,180,40,20);g.fill();
 if(tp!=null&&tp<1){g.fillStyle=`rgba(230,20,50,${.6*(1-tp)})`;g.beginPath();g.arc(390,860,46+70*out(tp),0,7);g.fill()}
 g.restore();st.needsUpdate=true}
const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.22,2.22*SH/780),new THREE.MeshBasicMaterial({map:st,transparent:true,toneMapped:false}));scr.position.z=.103;ph.add(scr);
const deco=new THREE.Group();deco.position.x=FX;for(let i=0;i<9;i++){const m=paper(labelC('KSJ'[i%3],i+20),LW,LH);m.rotation.set(-Math.PI/2,0,(hash(i+50)-.5)*1.6);m.position.set((i%2?1.75:-1.75)+(hash(i+60)-.5)*.5,.02+i*.012,(i-4)*.85);deco.add(m)}sc.add(deco);

/* ---------- station E: one page, label + invoice ---------- */
const EX=40,src=await img('tex/src-001.jpg'),E0=new THREE.Group();E0.position.x=EX;sc.add(E0);const EW=3.3,EH=EW*src.height/src.width,FR=.445;
const half=(a,b)=>{const h=EH*(b-a),g=new THREE.PlaneGeometry(EW,h,12,12);const q=g.attributes.uv;for(let k=0;k<q.count;k++)q.setY(k,1-(a+(1-q.getY(k))*(b-a)));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:ctex(src),roughness:.88,side:2}));m.castShadow=m.receiveShadow=true;m.rotation.x=-Math.PI/2;m.userData.z=-EH/2+EH*(a+b)/2;E0.add(m);return m};
const top=half(0,FR),bot=half(FR,1);

const seq=async(d,n)=>{const a=[];for(let i=1;i<=n;i++)a.push(await img(`foot/${d}/${String(i).padStart(3,'0')}.jpg`));return a};
const woman=await seq('woman',46);

/* ---------- camera ---------- */
const KA=[[-.6,.0,10.2,1.5,0,0,-.2,.06],[.42,.05,8.7,1.2,.05,0,-.2,.0,out],[sw,-.12,8.3,1.1,.05,0,-.2,-.03,lin],[sw+.62,.16,7.7,1.0,.1,0,-.15,.05,io],[at('w1')-.06,.1,7.2,.9,.1,0,-.12,.01,lin],
 [at('w1')+.24,-.25,4.7,1.9,-.02,.1,-.75,-.07,io],[s1-.10,-.12,4.4,1.7,0,.1,-.8,-.04,lin],[s1+.05,0,4.0,1.5,0,.1,-.85,.03,out],[gal-.03,.08,3.8,1.4,0,.1,-.85,.05,lin],
 [gal+.13,.0,3.0,.3,0,.2,-.95,-.20,out],[c2,.05,2.6,.2,0,.2,-.95,-.26,lin]];
const KA2=[[c2-.2,.4,3.4,3.9,0,.1,1.0,.16],[c2+.22,.2,4.6,3.2,0,.1,.9,.05,out],[s2,.1,4.4,3.0,0,.1,.95,.03,lin],[s2+.24,.0,7.6,1.4,0,0,.05,-.05,io],[big-.03,0,7.2,1.2,0,0,.05,-.01,lin],[big+.10,0,8.6,1.2,0,0,0,.05,out],[c3,.0,7.6,1.0,0,0,0,-.03,lin]];
const KT=[[c4-.1,FX-1.4,6.8,4.4,FX,.6,0,.24],[c4+.36,FX-.4,5.2,4.6,FX,.9,-.2,.05,out],[c5,FX+.3,4.6,4.4,FX,.9,-.1,-.04,lin]];
const KS=[[c5-.1,CX+.5,10.6,1.4,CX,0,.1,-.18],[c5+.24,CX,8.8,1.4,CX,0,.3,.02,out],[c6,CX-.05,8.1,1.4,CX,0,.3,-.04,lin]];
const KA3=[[c6-.1,1.0,4.2,-.4,.5,.3,-1.0,.16],[c6+.22,.75,3.5,-.2,.55,.3,-1.0,.06,out],[at('w3',.42),.6,3.2,-.3,.55,.3,-1.0,.0,lin],[at('w3',.60),.5,3.3,1.9,.5,.3,1.02,-.07,io],[c7,.4,2.8,1.7,.5,.3,1.02,-.12,lin]];
const fx=[at('m4',1.18),at('m4',1.52),at('m4',2.06)];
const KC=[[c7-.1,CX+.4,11,1.6,CX,0,0,-.18],[c7+.3,CX,9.2,1.3,CX,0,0,.03,out],[fx[0]-.12,CX,8.5,1.1,CX,0,0,-.02,lin],
 [fx[0]+.10,CX-1.0,3.3,-.6,CX-1.1,0,-1.45,-.07,out],[fx[1]-.08,CX-.95,3.1,-.6,CX-1.05,0,-1.45,-.05,lin],[fx[1]+.12,CX+.1,3.3,-.6,CX+.02,0,-1.45,.05,io],[fx[2]-.10,CX+.15,3.1,-.6,CX+.05,0,-1.45,.03,lin],[fx[2]+.12,CX+1.15,3.3,-.6,CX+1.1,0,-1.45,-.06,io],[c9,CX+1.2,2.9,-.6,CX+1.12,0,-1.45,-.09,lin]];
const KD=[[c9-.1,FX-1.0,6.4,3.2,FX,.2,0,.2],[c9+.30,FX-.2,5.2,2.1,FX,.2,.15,.03,out],[tap-.04,FX-.05,4.7,1.7,FX,.2,.30,-.03,lin],[tap+.10,FX,4.15,1.6,FX,.2,.36,.02,out],[c10,FX,3.9,1.5,FX,.2,.38,.03,lin]];
const KC2=[[c10-.1,CX-.3,6.6,1.0,CX,0,0,-.22],[c10+.25,CX,9.4,1.3,CX,0,0,.0,out],[k1-.05,CX,9.2,1.3,CX,0,0,.03,lin],[k1+.16,CX,8.9,1.1,CX,0,.05,-.05,io],[k2-.14,CX,8.7,1.1,CX,0,.05,-.02,lin],[k2+.14,CX,8.5,1.7,CX,0,.5,.05,io],[at('m6',2.12),CX,8.3,1.7,CX,0,.5,.03,lin],[c11,CX,8.8,1.3,CX,0,.2,0,io]];
const KE=[[c11-.1,EX+.6,10.2,2.0,EX,0,0,.18],[c11+.3,EX+.1,8.6,1.6,EX,0,-.1,.03,out],[at('w5',1.0),EX-.05,8.1,1.4,EX,0,-.1,-.03,lin],[cut,EX,7.4,1.0,EX,0,-.25,.0,io],[cut+.16,EX,8.5,1.3,EX,0,-.1,-.05,out],[c12,EX,7.6,1.0,EX,0,-.6,.03,lin]];
const KF=[[c12-.1,FX+1.7,5.2,5.6,FX,1.2,-.1,-.2],[c12+.32,FX+.5,5.0,5.6,FX,1.2,-.15,-.03,out],[ty,FX-.1,4.8,5.3,FX,1.2,-.15,.02,lin],[fin,FX-.4,4.4,4.9,FX,1.2,-.15,.05,lin]];
const KZ=KA.map((k,i)=>[k[0]+fin,...k.slice(1)]);
const scenes=[[0,KA],[c2,KA2],[c3,'w1'],[c4,KT],[c5,KS],[c6,KA3],[c7,KC],[c9,KD],[c10,KC2],[c11,KE],[c12,KF],[c13,KZ]];
const scn=t=>{let i=0;while(i<scenes.length-1&&t>=scenes[i+1][0])i++;return i};
const LAND=[.12,.26];
const shocks=[[LAND[0],.10],[LAND[1],.14],[sw+.5,.05],[s1,.17],[gal,.22],[s2,.18],[tg[0],.06],[tg[1],.08],[big,.26],[c4+.3,.08],[c5+.2,.08],[tap,.05],[k1,.08],[k2,.08],[cut,.18],...fx.map(f=>[f,.05])];
function pose(t,K){let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1],e=(b[8]||io)(cl((t-a[0])/(b[0]-a[0])));const v=[];for(let k=1;k<8;k++)v.push(lerp(a[k],b[k],e));
 const n=(f,s)=>Math.sin(t*f+s)+.5*Math.sin(t*f*2.3+s*2);v[0]+=n(2.1,1)*.016;v[1]+=n(1.7,2)*.012;v[3]+=n(1.9,4)*.012;v[5]+=n(2.4,5)*.012;v[6]+=n(1.3,3)*.004;
 for(const[s,m]of shocks)if(t>=s){const d=t-s,q=m*Math.exp(-d*9);v[0]+=q*Math.sin(d*75);v[3]+=q*Math.cos(d*68);v[5]+=q*Math.sin(d*83);v[6]+=q*.35*Math.sin(d*60)}return v}
function setCam(t,K){const v=pose(t,K);cam.position.set(v[0],v[1],v[2]);cam.up.set(0,1,-1).normalize();cam.lookAt(v[3],v[4],v[5]);cam.rotateZ(v[6]);sun.target.position.set(v[3],0,v[5]);sun.position.set(v[3]-5.4,6.8,v[5]-3.0)}
const flat=(m,x,y,z,r=0,tx_=0,ty_=0)=>{m.position.set(x,y,z);m.rotation.set(-Math.PI/2+tx_,ty_,r)};
function world(t,i){const K=scenes[i][1];if(K===KZ)t-=fin;
 A0.visible=K===KA||K===KA2||K===KA3||K===KZ;B0.visible=false;C0.visible=K===KC||K===KC2||K===KS;ph.visible=deco.visible=K===KD||K===KF||K===KT;E0.visible=K===KE;
 if(A0.visible){parcels.forEach((g,i)=>{const l=LAND[i],p=pr(t,l-.42,l),q=t>=l?Math.exp(-(t-l)*12)*Math.cos((t-l)*30)*.32:0;let y=t<l?5.5*(1-p*p):0;
   for(const[s,m]of[[gal,.5],[big,.45]])if(t>s&&t<s+.34)y+=m*Math.sin((t-s)/.34*Math.PI);const st=g.userData.st,ss=i?s2:s1;
   g.position.set(0,y,PZ[i]);g.rotation.set((1-p)*(i?-.9:.8),(i?-.05:.05)+(1-p)*.5,(1-p)*(i?.7:-.6));g.userData.m.scale.set(1+q*.1,1-q,1+q*.1);st.visible=t>=ss-.07&&K!==KA3;st.scale.setScalar(1+2.2*(1-out(pr(t,ss-.07,ss))))});
  const e=io(pr(t,sw,sw+.5));slabs.forEach((m,i)=>{const g=parcels[i],lift=Math.sin(e*Math.PI);if(e<=0){const v=new THREE.Vector3(.68,.45,0).applyEuler(g.rotation).add(g.position);m.position.copy(v);m.rotation.set(-Math.PI/2+g.rotation.x,g.rotation.z,g.rotation.y)}
   else{const z=lerp(PZ[i],PZ[1-i],e),par=parcels[e>.5?1-i:i];flat(m,.68+(i?.35:-.75)*lift,.45+lift*(i?1.5:.9)+par.position.y,z,(i?-1:1)*lift*.9+.05,lift*.5*(i?1:-1),0)}});
  rings.forEach((m,i)=>{const s=sw+.56+i*.12;m.visible=t>=s&&t<s2+3&&!(t>at('w1')-.05&&t<c6);m.position.set(.68,.62,PZ[i]);m.scale.setScalar(1+.9*(1-out(pr(t,s,s+.12))))});
  tags.forEach((m,i)=>{const s=tg[i],q=out(pr(t,s-.1,s));m.visible=t>=s-.1&&K===KA2;m.position.set(-.35,lerp(2.6,.8,q),PZ[i]+.42);m.rotation.set(-Math.PI/2,0,lerp(-.9,i?.10:-.12,q))});
  coins.forEach((m,i)=>{const d=t-big;m.visible=d>0&&d<1.3&&K===KA2;if(!m.visible)return;const a=hash(i*3.1)*6.283,sp=1.5+hash(i+5)*4;m.position.set(Math.cos(a)*sp*d,.5+(4.5+hash(i+9)*3.5)*d-6.5*d*d,Math.sin(a)*sp*d);if(m.position.y<.04)m.position.y=.04;m.rotation.set(d*9*(hash(i)-.3),a,d*8*(hash(i+2)-.4))})}
 if(K===KS){rowM.forEach((m,q)=>{const a=c5+.12+q*.12;m.visible=t>=a;m.scale.setScalar(.8+.2*back(pr(t,a,a+.16)))});sheets.forEach(q=>{q.m.visible=true;q.m.scale.setScalar(1);flat(q.m,gx(q.j),.03+q.i*.003,gz(q.j),0)})}
 if(K===KT){const p=out(pr(t,c4-.05,c4+.32));ph.position.set(FX,1.1+(1-p)*1.6,.1);ph.rotation.set(-Math.PI/2+.45,(1-p)*-2.4+.05*Math.sin(t*3),lerp(-.5,.03,p));screen(0,null)}
 if(K===KC||K===KC2){const two=K===KC2;rowM.forEach((m,r)=>{const s=r==1?k1:r==2?k2:k2+.5;m.visible=two&&t>=s;m.material.opacity=.95;m.scale.setScalar(.8+.2*back(pr(t,s,s+.16)))});
  sheets.forEach(q=>{const m=q.m;let x=gx(q.i)+q.ox,z=gz(q.i)+q.oz,r=q.r;if(!two){const s=c7+.10+q.i*.085,p=pr(t,s-.28,s);m.visible=p>0;let y=.03+q.i*.003+(1-p*p)*4;r+=(1-p)*2*(hash(q.i)-.5);let sx=1;q.i<3&&fx.forEach((f,n)=>{if(n===q.i){const u=back(pr(t,f-.02,f+.14))*(1-pr(t,n<2?fx[n+1]-.06:99,n<2?fx[n+1]+.1:100));y+=.55*u;r=lerp(r,0,u);z+=.05*u}});flat(m,x,y,z,r,(1-p)*1.6*(hash(q.i+7)-.5),(1-p)*2*(hash(q.i+3)-.5));m.scale.setScalar(sx)}
   else{m.visible=true;const s=mv+q.i*.022,e=io(pr(t,s,s+.42)),l=Math.sin(e*Math.PI);x=lerp(x,gx(q.j),e);z=lerp(z,gz(q.j),e);const row=Math.floor(q.j/3),hs=row==1?k1:row==2?k2:99,h=t>hs?Math.sin(pr(t,hs,hs+.3)*Math.PI)*.35:0;flat(m,x,.03+q.i*.003+l*(1.1+hash(q.i)*1.2)+h,z,lerp(r,0,e)+l*(hash(q.i+2)-.5)*2.4,l*(hash(q.i+8)-.5)*1.4,0)}})}
 if(K===KD){const p=out(pr(t,c9-.1,c9+.32));ph.position.set(FX,.14+(1-p)*2.6,.1);ph.rotation.set(-Math.PI/2+(1-p)*.7,(1-p)*-.9,lerp(.9,-.03,p)+.05*pr(t,c9,c10));screen(t<tap?0:1,t>=tap&&t<tap+.4?(t-tap)/.4:null)}
 if(K===KF){const p=out(pr(t,c12-.05,c12+.4));ph.position.set(FX,1.25+(1-p)*1.2,.1);ph.rotation.set(-Math.PI/2+.5,(1-p)*2.4+.06*Math.sin(t*2),lerp(.5,.03,p));screen(1,null)}
 if(K===KE){const d=Math.max(0,t-cut),e=out(pr(t,cut,cut+.32));flat(top,0,.05+.35*e,top.userData.z-.28*e+.75*e,.02*e,0);top.scale.setScalar(1+.10*e);flat(bot,.25*e+d*1.3,.05+e*.3,bot.userData.z+.35*e+d*d*5.5,-.22*e-d*.8,d*.6);}
}
/* ---------- captions: one to three words at a time, on the voice ---------- */
const C=[];const cap=(n,arr,e=.05)=>arr.forEach(([o,txt],i)=>C.push({s:at(n,o)-.05,e:i<arr.length-1?at(n,arr[i+1][0])-.05:end(n)+e,txt,f:n[0]==='w'}));
cap('w1',[[0,'bas...'],[.40,'*EK* return?']]);
cap('a1',[[0,'*TENSION* mat lo'],[.86,'ek *FREE TOOL*'],[1.92,'*END TAK* dekhna'],[2.78,'*LINK* de dunga']]);
cap('c5',[[0,'*SORT BY SKU*'],[.82,'*DABAO!*']]);
cap('w2',[[0,'*KYA?!*'],[.48,'*EK* galti se?']]);
cap('w3',[[0,'par *LABEL*'],[.48,'badle *KAISE?*']]);
cap('m4',[[0,'kyunki label'],[.56,'*MIX* aate hain'],[1.18,'*KURTI*'],[1.50,'*SAREE*'],[1.84,'phir *KURTI*']]);
cap('m6',[[0,'ab saari *KURTI*'],[.72,'*EK SAATH*'],[1.36,'saari *SAREE*'],[2.0,'*EK SAATH!*']]);
cap('w5',[[0,'*WAH!*'],[.56,'aur label *KAATNA?*']],.02);
cap('m7',[[0,'woh bhi *TOOL* karega!']],.0);
cap('m8',[[0,'*LINK* chahiye?'],[.88,'comment mein likho'],[1.60,'*"LINK"*']],.2);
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
const hookK=t=>{rich('2 PARCEL KE LABEL',285,80,1);rich('*BADAL GAYE!*',400,128,t>sw+.5&&t<sw+1?1+.14*Math.exp(-(t-sw-.5)*9):1);const k=at('m1',1.58);rich('kitna *NUKSAAN?*',1430,92,t>k?1+.10*cl((t-k)*9)+.16*Math.exp(-(t-k)*10):1)};
function bubble(t){const k=pop(t,c12+.25,.2);G.save();G.translate(W/2,1180);G.scale(k,k);G.shadowColor='rgba(0,0,0,.45)';G.shadowBlur=40;G.fillStyle='#fff';G.beginPath();G.roundRect(-410,-85,820,170,85);G.fill();G.shadowColor='transparent';G.textBaseline='middle';const n=Math.round(cl((t-ty)/.26)*4);G.font=n?'900 92px Poppins':'700 54px Poppins';G.fillStyle=n?'#1E3A8A':'#9aa3b2';G.fillText(n?'LINK'.slice(0,n):'Comment likho…',-350,8);G.font='800 56px Poppins';G.fillStyle='#0A84FF';G.fillText('Post',240,6);G.restore()}
function overlay(t){
 G.globalAlpha=1;
 if(t>=gal&&t<c2){G.globalCompositeOperation='multiply';G.fillStyle='rgba(255,40,40,.75)';G.fillRect(0,0,W,H);G.globalCompositeOperation='source-over'}
 G.drawImage(vig,0,0);G.globalCompositeOperation='overlay';G.drawImage(grain[Math.floor(t*30)%4],0,0,W,H);G.globalCompositeOperation='source-over';
 if(t<at('w1')-.05)hookK(t);if(t>=c13+.14)hookK(t-fin);
 if(t>=s1&&t<gal)rich('*1* RETURN',360,150,pop(t,s1,.12));
 if(t>=gal&&t<c2){const d=t-gal;G.save();G.translate(W/2,820);G.rotate(-.09);G.translate(-W/2,-820);rich('*GALAT!*',820,218,(1+1.6*Math.exp(-d*20))*(1+.10*d));G.restore()}
 if(t>=c2+.06&&t<big)rich('*2* RETURN!',360,160,t<s2?pop(t,c2+.06,.12):1+.3*Math.exp(-(t-s2)*11));
 if(t>=big&&t<c3){const d=t-big;rich('*₹350*',420,360,1+1.4*Math.exp(-d*16)+.05*d);if(d>.42)rich('*GAYE!*',1400,130,pop(t,big+.42))}
 if(t>=tg[0]&&t<c3)note('kareeb ₹175 har return · apna panel check karo',955,pr(t,tg[0],tg[0]+.1));
 if(t>=at('w1',.1)&&t<gal||t>=s2+.1&&t<big){const k=pop(t,at('w1',.1),.16);G.save();G.translate(W/2,222);G.scale(k,k);G.font='900 50px Poppins';G.textAlign='center';G.textBaseline='middle';G.fillStyle='#ffd91a';G.strokeStyle='#0b0b0d';G.lineWidth=8;G.beginPath();G.roundRect(-370,-42,740,84,42);G.stroke();G.fill();G.fillStyle='#0b0b0d';G.fillText('Aage FREE tool dikhaunga',0,4);G.restore()}
 if(t>=s2+.12&&t<big+.40)rich('*DONO* ko *GALAT* saaman!',1400,72,pop(t,s2+.12,.12));
 for(const c of C)if(t>=c.s&&t<c.e){const n=c.txt.replace(/\*/g,'').length;rich(c.txt,(u=>u>=c9&&u<c10||u>=c4&&u<c5)((c.s+c.e)/2)?310:1400,n<13?128:n<15?100:n<17?86:78,.78+.22*pop(t,c.s,.12),c.f)}
 if(t>=c12+.16&&t<c13){rich('*FREE* label tool',300,112,pop(t,c12+.16));bubble(t);note('bio mein bhi link hai',392,pr(t,c12+.6,c12+.8))}
 const fl=(s,d,a,c='255,255,255')=>{if(t>=s&&t<s+d){G.fillStyle=`rgba(${c},${a*(1-(t-s)/d)})`;G.fillRect(0,0,W,H)}};fl(s1,.1,.35);fl(gal,.14,.8);fl(s2,.1,.45);fl(big,.14,.8);fl(cut,.12,.5);
}
function clip(a,i,z,cy=.45){G.save();G.translate(W/2,H*cy);G.scale(z,z);G.drawImage(a[cl(Math.round(i),0,a.length-1)],-W/2,-H*cy,W,H);G.restore()}
function base(t,i,n=1){const k=scenes[i][1];
 if(k==='w1'){const d=t-c3;return clip(woman,d*20,1.10+.13*d+.45*Math.exp(-d*13)+(d>.5?.14*(1-Math.exp(-(d-.5)*20)):0),.38)}
 for(let j=0;j<n;j++){const q=t+j/n/60;setCam(q,k);world(q,i);ren.render(sc,cam);G.globalAlpha=1/(j+1);G.drawImage(ren.domElement,0,0)}G.globalAlpha=1}
const TR=[[c2,.26,'spin'],[c3,.16,'glitch'],[c4,.26,'whipL'],[c5,.22,'zoom'],[c6,.24,'whipU'],[c7,.30,'wipe'],[c9,.26,'spin'],[c10,.24,'zoom'],[c11,.24,'whipL'],[c12,.28,'spin'],[c13,.26,'whipU']];
const[ca,ga]=mk(W,H),[cb,gb]=mk(W,H);let caKey=-1;const[cs,gs]=mk(W,H);
const sheetC=(()=>{const[c,g]=mk(1500,2120);g.fillStyle='#fff';g.fillRect(0,0,1500,2120);g.drawImage(labelC('K',90),0,0,1500,1776);return c})();const CUTY=900;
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
window.frame=(t,blur=true)=>{t=cl(t,0,fin-.001);G.globalAlpha=1;const tr=TR.find(q=>t>=q[0]&&t<q[0]+q[1]);if(tr)trans(t,tr);else{const i=scn(t),K=scenes[i][1];let n=1;if(blur&&Array.isArray(K)){const a=pose(t,K),b=pose(t+1/60,K);const mv=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])+Math.hypot(a[3]-b[3],a[5]-b[5])+Math.abs(a[6]-b[6])*3;n=mv>.3?6:mv>.1?4:mv>.045?3:1;if(n<3&&(t<.3||(t>sw&&t<sw+.5)||(t>big&&t<big+.5)||(t>c7&&t<c7+1)||(t>mv0&&t<mv0+.65)||(t>cut&&t<cut+.5)))n=3}base(t,i,n)}overlay(t);return o.toDataURL('image/jpeg',.93)};
const mv0=mv;window.meta={total:fin,sw,s1,gal,c2,s2,tg,big,c3,c4,c5,c6,c7,fx,c9,tap,c10,mv,k1,k2,c11,cut,c12,ty,c13};window.ready=1;
