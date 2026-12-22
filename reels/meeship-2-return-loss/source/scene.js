import * as THREE from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const W=1080,H=1920,TL=await (await fetch('tl.json')).json(),L=TL.L;
const at=(n,o=0)=>L[n].s+o/TL.T, end=n=>L[n].s+L[n].d;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t, pr=(t,a,b)=>cl((t-a)/(b-a));
const io=x=>x<.5?16*x**5:1-(-2*x+2)**5/2, out=x=>1-(1-x)**3, inn=x=>x**3, back=x=>1+2.7*(x-1)**3+1.7*(x-1)**2;
let seed=7;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>hash(a+b*57.3);return lerp(lerp(h(i,j),h(i+1,j),u),lerp(h(i,j+1),h(i+1,j+1),u),v)};
await Promise.all(['700 40px Kalam','400 40px Kalam','800 40px Poppins','900 40px Poppins','700 40px Poppins'].map(f=>document.fonts.load(f,'₹aक')));await document.fonts.ready;
const img=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>j(s);i.src=s});

const ren=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);
ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.02;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,W/H,.05,80);
const hdr=await new HDRLoader().loadAsync('tex/env.hdr');const pm=new THREE.PMREMGenerator(ren);sc.environment=pm.fromEquirectangular(hdr).texture;sc.environmentIntensity=.55;
const sun=new THREE.DirectionalLight(0xffe6c4,2.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;
const S=sun.shadow.camera;S.left=-5;S.right=5;S.top=6;S.bottom=-6;S.near=1;S.far=30;sc.add(sun,sun.target);
const TL2=new THREE.TextureLoader(),tx=async(u,srgb,rx,ry)=>{const t=await TL2.loadAsync(u);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry);t.anisotropy=8;return t};
const [wd,wr,wn]=[await tx('tex/wood_diff.jpg',1,6,6),await tx('tex/wood_rough.jpg',0,6,6),await tx('tex/wood_nor_gl.jpg',0,6,6)];
const desk=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({map:wd,roughnessMap:wr,normalMap:wn,color:0xffffff}));desk.rotation.x=-Math.PI/2;desk.position.x=9;desk.receiveShadow=true;sc.add(desk);
const ctex=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};

/* ---------- parcels ---------- */
const PW=1.5,PD=1.04,cities=['SURAT','JAIPUR','PATNA','INDORE','KANPUR','NAGPUR','LUCKNOW','RANCHI','BHOPAL','PUNE'];
const bagCol=['#f3f1ee','#c9b9e8','#f5f2ec','#33333a','#e8d7bd','#f1eeea','#f1c9da'];
function parcelTex(i){const[c,g]=mk(1024,710);g.fillStyle=bagCol[i%7];g.fillRect(0,0,1024,710);
 g.fillStyle='rgba(120,60,140,.16)';g.fillRect(0,0,1024,64);g.fillStyle='rgba(0,0,0,.10)';for(let x=0;x<1024;x+=14)g.fillRect(x,64,7,3);
 g.save();g.translate(512+(R()-.5)*50,385+(R()-.5)*30);g.rotate((R()-.5)*.09);
 g.fillStyle='#fdfdfb';g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=10;g.fillRect(-370,-245,740,490);g.shadowBlur=0;g.fillStyle='#161616';
 g.font='800 40px Poppins';g.fillText('COD',-345,-190);g.fillRect(-345,-172,690,3);
 g.font='700 26px Poppins';g.fillText('DELIVER TO',-345,-135);g.font='900 62px Poppins';g.fillText(cities[i],-345,-72);
 for(let k=0;k<3;k++){g.fillStyle='#9a9a9a';g.fillRect(-345,-48+k*24,220+R()*150,11)}g.fillStyle='#161616';
 let x=-345;while(x<150){const w=2+Math.floor(R()*9);g.fillRect(x,60,w,120);x+=w+2+Math.floor(R()*8)}
 g.font='700 26px Poppins';g.fillText('ORDER #'+(i+1),-345,218);
 const q=9;for(let a=0;a<17;a++)for(let b=0;b<17;b++){const f=(a<5&&b<5)||(a>11&&b<5)||(a<5&&b>11);const v=f?((a%12===0||a%12===4||b%12===0||b%12===4||((a%12)==2&&(b%12)==2))):R()>.5;if(v)g.fillRect(188+a*q,-160+b*q,q,q)}
 g.restore();return c}
function pillow(i){const g=new THREE.PlaneGeometry(PW,PD,110,76);g.rotateX(-Math.PI/2);const p=g.attributes.position,h=.26+.06*hash(i+3);
 for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),u=Math.abs(x/(PW/2)),v=Math.abs(z/(PD/2));const m=(1-u**5)*(1-v**4);
  const cr=(vn(x*5+i*9,z*5)-.5)*.09+(vn(x*13+i*5,z*11)-.5)*.035+Math.abs(vn(x*3+z*4+i,z*2-x*3)-.5)*.05;const e=1-m;
  p.setY(k,.02+h*m+cr*(m*.6+.15)+Math.sin(x*42+i)*.010*(v>.85?1:0)+Math.sin(z*38)*.010*(u>.9?1:0));
  p.setX(k,x*(1-.03*vn(z*4,i)*u));p.setZ(k,z*(1-.05*vn(x*4,i+5)*v))}
 g.computeVertexNormals();return g}
const stampImg=(()=>{const[c,g]=mk(800,330);g.translate(400,165);g.strokeStyle=g.fillStyle='#d3121c';g.lineWidth=16;g.strokeRect(-370,-135,740,270);g.lineWidth=5;g.strokeRect(-345,-110,690,220);g.font='900 158px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText('RETURN',0,10,660);g.globalCompositeOperation='destination-out';for(let k=0;k<900;k++){g.globalAlpha=R()*.8;g.beginPath();g.arc((R()-.5)*760,(R()-.5)*300,R()*4,0,7);g.fill()}return c})();
const parcels=[];const RET=[5,6];
for(let i=0;i<10;i++){const c=parcelTex(i),t=ctex(c);const m=new THREE.Mesh(pillow(i),new THREE.MeshPhysicalMaterial({map:t,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,side:2}));m.castShadow=m.receiveShadow=true;
 const st=new THREE.Mesh(new THREE.PlaneGeometry(1.25,.52),new THREE.MeshStandardMaterial({map:ctex(stampImg),transparent:true,roughness:.8,depthTest:false,polygonOffset:true}));st.rotation.x=-Math.PI/2;st.rotation.z=.22;st.position.y=.4;st.visible=false;st.renderOrder=5;
 const gr=new THREE.Group();gr.add(m,st);gr.userData={x:(i%2?.82:-.82)+(R()-.5)*.08,z:-2.45+Math.floor(i/2)*1.2+(R()-.5)*.06,r:(R()-.5)*.16,st,m};sc.add(gr);parcels.push(gr)}
/* red price tags for returns */
const tagTex=(()=>{const[c,g]=mk(560,300);g.fillStyle='#ffe94d';g.fillRect(0,0,560,300);g.fillStyle='#c5101a';g.font='700 190px Kalam';g.textAlign='center';g.fillText('–₹175',280,212);return ctex(c)})();
const tags=RET.map(()=>{const g=new THREE.PlaneGeometry(.92,.49,20,1);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setZ(k,.06*((p.getX(k)+.46)/.92)**2);g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tagTex,roughness:.85,side:2,transparent:true,depthTest:false}));m.renderOrder=6;m.castShadow=true;m.visible=false;sc.add(m);return m});

/* ---------- notebook ---------- */
const NX=9,NW=4.1,NH=6.2;
const nb=new THREE.Group();nb.position.set(NX,0,0);nb.rotation.y=.045;sc.add(nb);
const paperN=await tx('tex/pz/Paper001_1K-JPG_NormalGL.jpg',0,2,3);
const cover=new THREE.Mesh(new RoundedBoxGeometry(NW+.16,.1,NH+.16,3,.04),new THREE.MeshStandardMaterial({color:0x8f1d24,roughness:.6}));cover.position.y=.05;cover.castShadow=cover.receiveShadow=true;nb.add(cover);
const blk=new THREE.Mesh(new THREE.BoxGeometry(NW,.14,NH),new THREE.MeshStandardMaterial({color:0xefe9da,roughness:.95}));blk.position.y=.17;blk.castShadow=blk.receiveShadow=true;nb.add(blk);
const CW=1024,CH=1548;
const base=(()=>{const[c,g]=mk(CW,CH);g.fillStyle='#fbf7ea';g.fillRect(0,0,CW,CH);for(let k=0;k<5000;k++){g.fillStyle=`rgba(120,95,50,${R()*.05})`;g.fillRect(R()*CW,R()*CH,R()*4,R()*3)}
 g.strokeStyle='rgba(90,140,200,.42)';g.lineWidth=2.5;for(let y=190;y<CH;y+=74){g.beginPath();g.moveTo(0,y);g.lineTo(CW,y);g.stroke()}g.strokeStyle='rgba(215,70,80,.55)';g.beginPath();g.moveTo(118,0);g.lineTo(118,CH);g.stroke();return c})();
const BL='#1c37a6',RD='#d0131d',BK='#22242c';
const pages=[0,1].map(()=>{const[c,g]=mk(CW,CH);return{c,g,t:ctex(c),items:[],key:''}});
const sx=x=>140+(x-150)*.85;const wr1=(p,text,x,y,size,color,t0,d,o={})=>pages[p].items.push({k:'w',text,x:sx(x),y,size:size*.86,color,t0,d,...o});
const ln=(p,pts,color,w,t0,d,o={})=>pages[p].items.push({k:'l',pts:pts.map(q=>[sx(q[0]),q[1]]),color,w,t0,d,...o});
wr1(0,'10 order',160,170,104,BK,-2,.1);wr1(0,'2 return',610,170,104,RD,-2,.1);
wr1(0,'margin  ₹30',160,332,104,BL,at('d1',.07),.6);
wr1(0,'8 × ₹30',150,492,108,BL,at('d1',1.35),.75);wr1(0,'= ₹240',610,492,136,BL,at('d1',2.75),.6);
const tL=at('a2',.02);
ln(0,[[600,505],[1000,395]],RD,17,tL,.11);ln(0,[[575,395],[990,512]],RD,17,tL+.13,.11);
wr1(0,'–₹110',150,800,300,RD,at('a2',1.3),.55);ln(0,[[150,852],[520,836],[950,858]],RD,14,at('a2',2.2),.2);
wr1(0,'kamaya   ₹240',160,1060,116,BL,at('d3',.3),.7);wr1(0,'kata      ₹350',160,1220,116,RD,at('d3',1.5),.75);
ln(0,[[560,1150],[720,1120],[930,1165],[940,1240],[760,1275],[575,1245],[545,1185],[600,1135]],RD,10,at('d3',2.45),.25);
wr1(1,'Return ka kharcha',160,264,106,RD,at('a4',.9),.75);wr1(1,'→ price mein jodo',160,420,106,BK,at('a4',2.0),.8);
wr1(1,'₹350 ÷ 8 order',160,640,124,BL,at('a5',.1),1.2);
wr1(1,'= ₹44',170,880,240,RD,at('a5',2.9),.5);wr1(1,'har order',560,1030,100,RD,at('a5',3.7),.4);
ln(1,[[140,900],[130,750],[330,670],[620,670],[850,730],[860,880],[640,945],[300,945],[140,870]],RD,11,at('a5',3.4),.3);
wr1(1,'margin ₹30',160,1200,108,BL,at('d4',.3),.6);wr1(1,'< ₹44',800,1200,112,RD,at('d4',1.1),.5);
let pen=null;
function drawPage(i,t){const P=pages[i];let key='';for(const it of P.items)key+=pr(t,it.t0,it.t0+it.d).toFixed(3)+',';if(P.key===key)return;P.key=key;const g=P.g;g.drawImage(base,0,0);
 for(const it of P.items){const p=pr(t,it.t0,it.t0+it.d);if(p<=0)continue;g.save();
  if(it.k==='w'){g.font=`700 ${it.size}px Kalam`;const w=it.w??=g.measureText(it.text).width;g.beginPath();g.rect(it.x-10,it.y-it.size*1.1,(w+20)*p,it.size*1.6);g.clip();g.fillStyle=it.color;g.fillText(it.text,it.x,it.y)}
  else{g.strokeStyle=it.color;g.lineWidth=it.w;g.lineCap=g.lineJoin='round';const c=new THREE.CatmullRomCurve3(it.pts.map(q=>new THREE.Vector3(q[0],q[1],0)));g.beginPath();const n=40;for(let k=0;k<=n*p;k++){const v=c.getPoint(k/n);k?g.lineTo(v.x,v.y):g.moveTo(v.x,v.y)}g.stroke()}
  g.restore()}P.t.needsUpdate=true}
function penAt(t){let best=null;for(let i=0;i<2;i++)for(const it of pages[i].items){if(it.t0<0)continue;if(t>=it.t0-.02&&t<=it.t0+it.d+.02){const p=pr(t,it.t0,it.t0+it.d);let x,y;if(it.k==='w'){pages[i].g.font=`700 ${it.size}px Kalam`;it.w??=pages[i].g.measureText(it.text).width;x=it.x+it.w*p;y=it.y-it.size*(.32+.28*Math.sin(p*it.text.length*4.4))}else{const v=new THREE.CatmullRomCurve3(it.pts.map(q=>new THREE.Vector3(q[0],q[1],0))).getPoint(p);x=v.x;y=v.y}best={x,y,c:it.color}}}return best}
const pgGeo=new THREE.PlaneGeometry(NW,NH,6,48);pgGeo.rotateX(-Math.PI/2);const pg0=pgGeo.attributes.position.array.slice();
const pm1=new THREE.MeshStandardMaterial({map:pages[0].t,normalMap:paperN,normalScale:new THREE.Vector2(.5,.5),roughness:.92,shadowSide:2});
const page1=new THREE.Mesh(pgGeo,pm1);page1.position.y=.252;page1.castShadow=page1.receiveShadow=true;nb.add(page1);
const back1=new THREE.Mesh(pgGeo,new THREE.MeshStandardMaterial({map:ctex(base),normalMap:paperN,roughness:.92,side:THREE.BackSide}));back1.position.y=.252;nb.add(back1);
const page2=new THREE.Mesh(new THREE.PlaneGeometry(NW,NH).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:pages[1].t,normalMap:paperN,normalScale:new THREE.Vector2(.5,.5),roughness:.92}));page2.position.y=.244;page2.receiveShadow=true;nb.add(page2);
let lastFlip=-1;
function flip(p){if(p===lastFlip)return;lastFlip=p;const a=pgGeo.attributes.position;const rows=49,cols=7,ds=NH/48;let y=0,z=-NH/2;for(let r=0;r<rows;r++){const s=r/48;const th=Math.PI*cl(p*1.7-.7*(1-s))*.985;if(r){y+=Math.sin(th)*ds;z+=Math.cos(th)*ds}for(let c=0;c<cols;c++){const k=r*cols+c;a.setXYZ(k,pg0[k*3],y+(Math.sin(c*.9+s*5)+1)*.03*s*cl(Math.min(p,1-p)*6),z)}}a.needsUpdate=true;pgGeo.computeVertexNormals()}
const ringM=new THREE.MeshStandardMaterial({color:0xd8d8dc,metalness:1,roughness:.25});for(let k=0;k<17;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(.13,.02,10,28),ringM);r.rotation.y=Math.PI/2;r.position.set(-NW/2+.2+k*(NW-.4)/16,.24,-NH/2);r.castShadow=true;nb.add(r)}
/* pen */
const penG=new THREE.Group();{const mat=(c,r=.3,m=0)=>new THREE.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,clearcoat:.6});const cy=(a,b,h,y,m)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,24),m);q.position.y=y;q.castShadow=true;penG.add(q);return q};
 cy(.045,.012,.16,.08,mat(0xd9b45a,.25,1));cy(.105,.045,.36,.34,mat(0x222831));penG.userData.b=cy(.11,.105,2.3,1.67,mat(0xffffff,.25));cy(.112,.112,.5,2.95,mat(0x222831));}
nb.add(penG);
/* coins */
const coinT=(()=>{const[c,g]=mk(512,512);g.fillStyle='#e7b93c';g.fillRect(0,0,512,512);g.strokeStyle='#9a6d12';g.lineWidth=18;g.beginPath();g.arc(256,256,222,0,7);g.stroke();g.fillStyle='#7a520a';g.font='900 210px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText('₹30',256,272,380);return ctex(c)})();
const cm=new THREE.MeshStandardMaterial({color:0xe9b741,metalness:1,roughness:.3}),cf=new THREE.MeshStandardMaterial({map:coinT,metalness:.75,roughness:.34});
const coins=[...Array(8)].map((_,i)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.09,48),[cm,cf,cf]);m.castShadow=m.receiveShadow=true;m.userData={x:-1.3+(i%4)*.92+(R()-.5)*.1,z:.95+Math.floor(i/4)*1.05+(R()-.5)*.1,a:R()*6,r:(R()-.5)*.5};nb.add(m);return m});
/* phone */
const FX=18;const ph=new THREE.Group();sc.add(ph);
const body=new THREE.Mesh(new RoundedBoxGeometry(2.36,4.96,.2,6,.1),new THREE.MeshPhysicalMaterial({color:0x15161a,metalness:.6,roughness:.3,clearcoat:1}));body.castShadow=true;ph.add(body);
const shots=[];for(let i=0;i<13;i++){const im=await img(`tex/s${i}.png`);const[c,g]=mk(780,1688);const r=70;g.beginPath();g.roundRect(0,0,780,1688,r);g.clip();g.fillStyle='#fff';g.fillRect(0,0,780,1688);g.drawImage(im,0,76,780,1688);g.fillStyle='#fff';g.fillRect(0,1590,780,98);g.drawImage(im,0,im.height-im.width*98/780,im.width,im.width*98/780,0,1590,780,98);g.fillStyle='#111';g.font='700 28px Poppins';g.fillText('9:41',60,50);g.fillStyle='#000';g.beginPath();g.roundRect(300,18,180,44,22);g.fill();shots.push(ctex(c));ren.initTexture(shots[i])}
const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.22,2.22*1688/780),new THREE.MeshBasicMaterial({map:shots[0],transparent:true,toneMapped:false}));scr.position.z=.103;ph.add(scr);
const foot=[];for(let i=1;i<=46;i++)foot.push(await img(`foot/${String(i).padStart(3,'0')}.jpg`));
const logo=await img('/logo.jpg').catch(()=>null);

/* ---------- camera path : [t, px,py,pz, lx,ly,lz, roll, ease] ---------- */
const w=.17; /* half-length of a whip */
const c1=at('d1')-.02,c3=at('d2')-.03,c4=end('d2')+.05,c5=at('d3')-.03,c6=at('a4')+.02,c8=at('a6')-.02,fin=TL.total;
const P3=parcels[RET[0]].userData,P6=parcels[RET[1]].userData;
const sr=at('a3',3.25);
const K=[
[0,0,9.6,1.2, 0,0,.0,.10],[.55,0,7.7,.9, 0,0,0,.02,out],[c1-w,.0,7.0,.8, 0,0,.05,-.03,x=>x],
[c1+w,NX+.1,7.6,2.4, NX+.1,0,-.75,.02,io],[at('d1',2.7),NX+.1,7.1,2.2, NX+.1,0,-.75,-.02,x=>x],[at('a2'),NX+.15,6.9,2.0, NX+.12,0,-.8,-.03,x=>x],
[at('a2')+.16,NX+.35,4.4,-.2, NX+.45,0,-1.45,.13,out],[at('a2',1.0),NX+.35,4.5,-.2, NX+.45,0,-1.45,.10,x=>x],
[at('a2',1.32),NX,7.1,1.3, NX,0,-.55,-.06,io],[c3-.2,NX,6.8,1.1, NX,0,-.5,-.09,x=>x],[c3+.02,NX,.5,-.2, NX,0,-.25,-.9,inn],
[c4-.02,P3.x+.5,9,P3.z+2.4, P3.x,0,P3.z,.8,x=>x],[c4+.32,P3.x+.35,2.7,P3.z+2.5, P3.x+.02,.1,P3.z,.05,out],[sr-.12,P3.x-.3,2.3,P3.z+2.1, P3.x,.1,P3.z-.02,-.04,x=>x],
[sr+.2,P6.x+.4,2.8,P6.z+2.4, P6.x,.1,P6.z,.06,io],[at('a3',4.1),P6.x+.2,2.6,P6.z+2.2, P6.x,.1,P6.z,.03,x=>x],[at('a3',4.45),0,7.6,1.6, 0,0,-.1,-.05,io],[c5-w,0,7.2,1.5, 0,0,-.1,-.02,x=>x],
[c5+w,NX+.05,7.3,2.9, NX+.05,0,.75,.03,io],[c6-.12,NX+.05,6.9,2.8, NX+.05,0,.85,.0,x=>x],
[c6+.42,NX+.05,7.9,1.6, NX+.05,0,-1.0,-.04,io],[at('a5')-.1,NX+.05,7.4,1.3, NX+.05,0,-1.1,-.02,x=>x],[at('a5',.3),NX+.05,7.4,1.6, NX+.05,0,-.6,.02,io],[at('a5',2.8),NX+.05,7.1,1.5, NX+.05,0,-.45,.01,x=>x],[at('a5',2.98),NX,6.0,1.2, NX,0,-.1,.07,out],[end('a5'),NX,6.4,1.4, NX,0,.0,.04,x=>x],[at('d4',.45),NX+.05,7.0,2.6, NX+.05,0,.85,-.03,io],[c8-w,NX+.05,6.7,2.6, NX+.05,0,.95,-.04,x=>x],
[c8+w,FX-.2,4.6,3.9, FX,.3,.15,.05,io],[at('a6',1.5),FX-.1,3.9,3.4, FX,.3,.35,.03,x=>x],[at('a6',2.7),FX+.05,3.4,3.0, FX,.35,.55,-.02,io],[at('a6',3.2),FX+.15,3.5,3.1, FX,.35,.55,-.03,x=>x],[at('a7'),FX+.1,4.4,4.0, FX,.5,.0,0,io],[fin,FX,4.2,4.2, FX,.5,0,.0,x=>x]];
const shocks=[[at('a1',.90),.05],[at('a1',1.02),.05],[tL,.16],[at('a2',1.35),.13],[c4+.22,.14],[at('a3',2.07),.12],[sr+.22,.12],[at('a5',2.95),.12],[at('a7'),.05]];
function pose(t){let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1],e=(b[8]||io)(cl((t-a[0])/(b[0]-a[0])));const v=[];for(let k=1;k<8;k++)v.push(lerp(a[k],b[k],e));
 const n=(f,s)=>Math.sin(t*f+s)+.5*Math.sin(t*f*2.3+s*2);v[0]+=n(2.1,1)*.018;v[1]+=n(1.7,2)*.014;v[3]+=n(1.9,4)*.014;v[5]+=n(2.4,5)*.014;v[6]+=n(1.3,3)*.004;
 for(const[s,m]of shocks)if(t>=s){const d=t-s,q=m*Math.exp(-d*9);v[0]+=q*Math.sin(d*75);v[3]+=q*Math.cos(d*68);v[5]+=q*Math.sin(d*83);v[6]+=q*.35*Math.sin(d*60)}return v}
function setCam(t){const v=pose(t);cam.position.set(v[0],v[1],v[2]);cam.up.set(0,0,-1);if(Math.abs(v[2]-v[5])>1.5||v[1]<4)cam.up.set(0,1,-1).normalize();cam.lookAt(v[3],v[4],v[5]);cam.rotateZ(v[6]);sun.target.position.set(v[3],0,v[5]);sun.position.set(v[3]-5.4,6.8,v[5]-3.6)}
const isFoot=t=>t>=c3+.02&&t<c4-.02;
function world(t){
 parcels.forEach((g,i)=>{const u=g.userData;const land=.02+i*.062;const p=cl((t-land+.34)/.34);const y=t<land?7*(1-p*p):.0;const sq=t>=land?Math.exp(-(t-land)*13)*Math.cos((t-land)*30)*.35:0;
  let yy=y,rx=(1-p)*(hash(i)*2.4-1.2),rz=(1-p)*(hash(i+9)*2-1);
  const ri=RET.indexOf(i);if(ri>=0){const s0=ri?sr+.2:c4+.2;const q=pr(t,s0-.3,s0);if(t>s0-.6&&t<s0){yy=5*(1-q*q);rx=(1-q)*1.3}if(ri&&t>c4&&t<=s0-.3)yy=30;const st=at('a1',ri?1.02:.90);u.st.visible=t>=st;const k=1+1.6*(1-out(pr(t,st,st+.1)));u.st.scale.setScalar(k)}
  g.position.set(u.x,yy,u.z);g.rotation.set(rx,u.r,rz);u.m.scale.set(1+sq*.12,1-sq,1+sq*.12)});
 tags.forEach((m,i)=>{const u=parcels[RET[i]].userData,s=i?at('a3',3.75):at('a3',2.0);m.visible=t>=s-.12;const q=out(pr(t,s-.12,s));m.position.set(u.x+.08,lerp(1.6,.42,q),u.z+.36);m.rotation.set(-Math.PI/2+.10,0,lerp(-.8,-.13,q));});
 const f=io(pr(t,c6-.1,c6+.55));flip(f);page1.visible=true;drawPage(0,t);if(t>c6-.5)drawPage(1,t);else if(!pages[1].key)drawPage(1,0);
 const pa=penAt(t);if(pa){penG.visible=true;const x=(pa.x/CW-.5)*NW,z=(pa.y/CH-.5)*NH;penG.position.set(x,.27,z);penG.rotation.set(.62,0,-.62);penG.userData.b.material.color.set(pa.c===RD?0xc21820:pa.c===BK?0x33363f:0x1d43c4);pen={x,z,t}}else{penG.visible=false}
 coins.forEach((m,i)=>{const u=m.userData,s=at('d1',1.35)+i*.085;const q=pr(t,s-.28,s);let x=u.x,z=u.z,y=lerp(5,.30,q*q),rx=(1-q)*5,rz=(1-q)*3;if(t>s){const d=t-s;y+=Math.abs(Math.sin(d*17))*.22*Math.exp(-d*8);rx=Math.sin(d*26)*.25*Math.exp(-d*8)}
  const h=at('a2',1.3)+.02;if(t>h){const d=t-h;x+=(u.x*2.2+(hash(i)-.5)*3)*d*2.2;z+=(1.5+hash(i+4)*4)*d*1.6;y+=7*d*(1+hash(i+2)*.6)-9*d*d;rx=d*14*(hash(i)+.4);rz=d*11*(hash(i+7)-.3)}
  m.visible=t>s-.28&&t<h+1&&t<c3;m.position.set(x,y,z);m.rotation.set(rx,u.a,rz)});
 const lift=out(pr(t,at('a7')-.1,at('a7')+.4));ph.position.set(FX,.14+lift*.7,.35);ph.rotation.set(-Math.PI/2+lift*.42,0,lerp(.09,-.05,pr(t,c8,fin)));
 let k=0;const ts=[.5,.72,1.75,1.95,2.12,2.7].map(o=>at('a6',o));for(const s of ts)if(t>=s)k++;const sp=pr(t,at('a6',3.15),at('a6',3.75));if(sp>0)k=6+Math.round(io(sp)*6);scr.material.map=shots[Math.min(k,12)];
}
/* ---------- captions ---------- */
const C=[];const cap=(n,arr)=>arr.forEach(([o,txt],i)=>C.push({s:at(n,o)-.04,e:i<arr.length-1?at(n,arr[i+1][0])-.04:end(n)+.06,txt,f:n[0]==='d'}));
cap('d1',[[.07,'₹30 *margin*'],[1.35,'8 *deliver*'],[2.75,'*₹240!*']]);
cap('a2',[[.07,'*GALAT!*'],[.83,'tum *₹110* ke'],[2.2,'*GHAATE* mein ho']]);cap('d2',[[.07,'kya?!'],[.31,'*KAISE?*']]);
cap('a3',[[.07,'ek customer return pe'],[1.43,'kareeb *₹175* katte hain'],[3.31,'do return...'],[4.19,'*₹350* gaye']]);
cap('d3',[[.07,'kamaya *₹240*'],[1.39,'aur kate *₹350*?']]);
cap('a4',[[.07,'haan!'],[.63,'return ka *kharcha*'],[2.0,'pehle se *price* mein jodo']]);
cap('a5',[[.07,'₹350 ko'],[1.03,'*8* delivered order mein baanto'],[2.95,'*₹44*'],[3.75,'har order pe']]);
cap('d4',[[.07,'aur main ₹30 ke'],[.79,'margin pe *khush* thi']]);
cap('a6',[[.07,'apne *panel* mein'],[.71,'product kholo'],[1.67,'*return shipping fee* dekho'],[3.15,'aur apna *hisaab* lagao']]);
const o=document.getElementById('o'),G=o.getContext('2d');
const grain=[0,1,2,3].map(()=>{const[c,g]=mk(270,480);const d=g.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=16}g.putImageData(d,0,0);return c});
const vig=(()=>{const[c,g]=mk(W,H);const r=g.createRadialGradient(W/2,H/2,H*.33,W/2,H/2,H*.64);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(0,0,0,.42)');g.fillStyle=r;g.fillRect(0,0,W,H);return c})();
function words(txt){const a=[];txt.split('*').forEach((s,i)=>s.trim().split(/\s+/).filter(Boolean).forEach(x=>a.push([x,i%2])));return a}
function rich(txt,y,size,sc,f){G.save();G.translate(W/2,y);G.scale(sc,sc);G.textAlign='left';G.textBaseline='middle';G.font=`900 ${size}px Poppins`;G.lineJoin='round';
 const ws=words(txt),sp=size*.26;const lines=[[]];let x=0;for(const q of ws){const wd=G.measureText(q[0]).width;if(x+wd>860&&x){lines.push([]);x=0}lines.at(-1).push([...q,wd]);x+=wd+sp}
 lines.forEach((l,j)=>{const tw=l.reduce((a,q)=>a+q[2]+sp,-sp);let px=-tw/2,py=(j-(lines.length-1)/2)*size*1.14;for(const q of l){G.lineWidth=size*.24;G.strokeStyle='#0b0b0d';G.shadowColor='rgba(0,0,0,.5)';G.shadowBlur=18;G.shadowOffsetY=6;G.strokeText(q[0],px,py);G.shadowColor='transparent';G.fillStyle=q[1]?'#ffd91a':f?'#ffd3e4':'#fff';G.fillText(q[0],px,py);px+=q[2]+sp}});G.restore()}
function overlay(t){
 G.globalAlpha=1;G.drawImage(vig,0,0);G.globalCompositeOperation='overlay';G.drawImage(grain[Math.floor(t*30)%4],0,0,W,H);G.globalCompositeOperation='source-over';
 if(t<c1){const k=t<.02?1:1;rich('*10* ORDER',270,150,k);rich('*2* RETURN',430,150,t<at('a1',.62)?1:1+.18*Math.exp(-(t-at('a1',.62))*9));if(t>=at('a1',1.68))rich('kitna *kamaya?*',1390,104,back(pr(t,at('a1',1.68),at('a1',1.68)+.14)))}
 for(const c of C)if(t>=c.s&&t<c.e)rich(c.txt,1400,c.txt.length<12?122:92,.82+.18*back(pr(t,c.s,c.s+.11)),c.f);
 if(t>c4&&t<c5){G.font='700 37px Poppins';G.textAlign='center';G.fillStyle='rgba(10,10,12,.78)';G.beginPath();G.roundRect(W/2-475,1192,950,66,33);G.fill();G.fillStyle='rgba(255,255,255,.95)';G.strokeStyle='rgba(0,0,0,.75)';G.lineWidth=7;const s='sellers ka bataya rate · apna panel check karo';G.fillText(s,W/2,1238)}
 if(t>=at('a7')){const k=back(pr(t,at('a7'),at('a7')+.2));rich('*FREE* calculator',290,90,k);if(t>=at('a7',1.35))rich('link in *bio*',420,120,back(pr(t,at('a7',1.35),at('a7',1.35)+.16)));
  G.save();G.globalAlpha=pr(t,at('a7',.4),at('a7',.7));G.font='800 46px Poppins';G.textAlign='center';G.lineWidth=12;G.strokeStyle='#0b0b0d';G.strokeText('@mee.ship',W/2,1500);G.fillStyle='#fff';G.fillText('@mee.ship',W/2,1500);G.restore()}
 const fl=(s,d,a)=>{if(t>=s&&t<s+d){G.fillStyle=`rgba(255,255,255,${a*(1-(t-s)/d)})`;G.fillRect(0,0,W,H)}};fl(c3+.02,.12,.75);fl(c4-.02,.12,.6);
}
function shot(t){if(isFoot(t)){const i=Math.floor((t-c3-.02)*30);const u=(t-c3)/(c4-c3);let z=1.04+.10*u+.5*Math.exp(-(t-c3)*16);if(c4-t<.14)z+=2.2*inn(1-(c4-t)/.14);const sh=Math.exp(-(t-c3)*8)*26;G.save();G.translate(W/2+Math.sin(t*90)*sh,H*.42+Math.cos(t*77)*sh);G.scale(z,z);G.drawImage(foot[cl(i,0,45)],-W/2,-H*.42,W,H);G.restore();return}
 setCam(t);world(t);ren.render(sc,cam);G.drawImage(ren.domElement,0,0)}
window.frame=(t,blur=true)=>{t=Math.max(0,t);const a=pose(t),b=pose(t+1/60);const mv=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])+Math.hypot(a[3]-b[3],a[5]-b[5])+Math.abs(a[6]-b[6])*3;
 let n=!blur?1:mv>.45?10:mv>.14?6:mv>.06?3:1;if(blur&&n<3&&(t<.75||(t>at('a2',1.3)&&t<at('a2',1.3)+.5)))n=3;if(blur&&isFoot(t)&&(c4-t<.14||t-c3<.12))n=5;
 for(let k=0;k<n;k++){G.globalAlpha=1/(k+1);shot(t+k/n/60)}G.globalAlpha=1;overlay(t);return o.toDataURL('image/jpeg',.93)};
window.meta={total:TL.total,marks:{c1,tL,c3,c4,sr,c5,c6,c8}};window.ready=1;
