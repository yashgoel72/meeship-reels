import * as THREE from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const W=1080,H=1920,TL=await (await fetch('tl.json')).json(),L=TL.L,B=TL.B;
const at=(n,o=0)=>L[n].s+o/TL.T, end=n=>L[n].s+L[n].d;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t, pr=(t,a,b)=>cl((t-a)/(b-a));
const io=x=>x<.5?16*x**5:1-(-2*x+2)**5/2, out=x=>1-(1-x)**3, inn=x=>x**3, back=x=>1+2.7*(x-1)**3+1.7*(x-1)**2, lin=x=>x;
let seed=7;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
await Promise.all(['700 40px Kalam','800 40px Poppins','900 40px Poppins','700 40px Poppins'].map(f=>document.fonts.load(f,'₹aक')));await document.fonts.ready;
const img=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>j(s);i.src=s});const lg=()=>{};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const ctex=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};

/* ---------- timeline ---------- */
const beat=x=>Math.round(x/B)*B;
const c1=beat(at('a1',1.22)),c2=beat(L.d1.s)-.04,gal=at('a2',.05),slam=L.a2.slam,c3=L.d2.s-.05,c4=L.a3.s-.08,c6=L.a4.s-.04,c7=L.a5.s-.12,c8=L.d3.s-.06,c9=L.d4.s-.06,c10=L.a6.s-.04,c10b=at('a6',.82),c11=L.a7.s-.06,fin=TL.total,c12=fin-.36;
const inv=at('a3',2.98),sl=c6-.02;

lg('fonts');const ren=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);
ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.0;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,W/H,.05,80);
const hdr=await new HDRLoader().loadAsync('tex/env.hdr');const pm=new THREE.PMREMGenerator(ren);sc.environment=pm.fromEquirectangular(hdr).texture;sc.environmentIntensity=.62;sc.background=sc.environment;sc.backgroundBlurriness=.45;sc.backgroundIntensity=.7;
const sun=new THREE.DirectionalLight(0xffeedb,2.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;sun.shadow.bias=-.0004;sun.shadow.normalBias=.012;
const S=sun.shadow.camera;S.left=-5;S.right=5;S.top=6;S.bottom=-6;S.near=1;S.far=30;sc.add(sun,sun.target);
const TL2=new THREE.TextureLoader(),tx=async(u,srgb,rx,ry)=>{const t=await TL2.loadAsync(u);if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(rx){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry)}t.anisotropy=8;return t};
const [wd,wr,wn]=[await tx('tex/wood_diff.jpg',1,12,6),await tx('tex/wood_rough.jpg',0,12,6),await tx('tex/wood_nor_gl.jpg',0,12,6)];
const desk=new THREE.Mesh(new THREE.PlaneGeometry(120,60),new THREE.MeshStandardMaterial({map:wd,roughnessMap:wr,normalMap:wn,color:new THREE.Color(1.7,2.05,2.1)}));desk.rotation.x=-Math.PI/2;desk.position.x=22;desk.receiveShadow=true;sc.add(desk);
lg('textures');const PWh=0xffffff;
const src=[];for(let i=1;i<=8;i++)src.push(await img(`tex/src-00${i}.jpg`));
const lab=[await img('tex/l-01.jpg'),await img('tex/l-02.jpg')],ivi=[await img('tex/i-01.jpg'),await img('tex/i-02.jpg')];
lg('pdfs');const A4W=2.1,A4H=2.97;

/* ---------- station 0: the pile ---------- */
const st0=new THREE.Group();sc.add(st0);
const side=new THREE.MeshStandardMaterial({color:0xe6e2d8,roughness:.95}),tops=src.map(i=>new THREE.MeshStandardMaterial({map:ctex(i),color:PWh,roughness:.9}));
const th=.013,sg=new THREE.BoxGeometry(A4W,th*.8,A4H);
const N=100,LAND0=c1-.25,LAND1=at('d1',1.05);
const landT=i=>LAND0+(LAND1-LAND0)*Math.pow(i/(N-1),.72);
const mats=i=>{const m=tops[i%8];return[side,side,m,m,side,side]};
const pile=[...Array(N)].map((_,i)=>{const m=new THREE.Mesh(sg,mats(i));m.castShadow=m.receiveShadow=true;m.userData={x:(R()-.5)*.16,z:(R()-.5)*.16,r:(R()-.5)*.13};st0.add(m);return m});
const few=[...Array(25)].map((_,i)=>{const m=new THREE.Mesh(sg,mats(i));m.castShadow=m.receiveShadow=true;m.userData={x:(R()-.5)*.03,z:(R()-.5)*.03,r:(R()-.5)*.025};return m});
const fewG=new THREE.Group();few.forEach((m,i)=>{m.position.set(m.userData.x,th*(i+.5),m.userData.z);m.rotation.y=m.userData.r;fewG.add(m)});st0.add(fewG);
{ /* top of the 25 pile is a real 4-label sheet from the tool */
 const[c,g]=mk(1571,2221);g.translate(1571,0);g.rotate(Math.PI/2);g.drawImage(lab[0],0,0,2221,1571);const m=new THREE.MeshStandardMaterial({map:ctex(c),color:PWh,roughness:.9});few[24].material=[side,side,m,m,side,side]}

/* ---------- station 1: one page, label above, invoice below ---------- */
const PX=9,pgW=1405,pgH=Math.round(1405*src[0].height/src[0].width);
const[pc,pg]=mk(pgW,pgH),pt=ctex(pc);let pkey='';
function drawPg(t){const a=out(pr(t,at('a3',.63),at('a3',1.0))),b=pr(t,inv,inv+.3),k=a.toFixed(3)+b.toFixed(3);if(k===pkey)return;pkey=k;pg.globalAlpha=1;pg.drawImage(src[0],0,0,pgW,pgH);const y=pgH*.435;
 if(a>0){pg.save();pg.globalCompositeOperation='multiply';pg.fillStyle='rgba(120,255,150,.62)';pg.fillRect(20,18,(pgW-40)*a,y-20);pg.restore();pg.strokeStyle='#0a9b3e';pg.lineWidth=16;pg.strokeRect(26,22,(pgW-52)*a,y-28)}
 if(b>0){pg.save();pg.globalCompositeOperation='multiply';pg.fillStyle=`rgba(255,120,120,${.55*b})`;pg.fillRect(20,y+36,pgW-40,pgH-y-60);pg.restore();pg.strokeStyle='#d0131d';pg.lineWidth=34;pg.lineCap='round';const p1=cl(b*2),p2=cl(b*2-1);pg.beginPath();pg.moveTo(120,y+120);pg.lineTo(lerp(120,pgW-120,p1),lerp(y+120,pgH-140,p1));pg.stroke();if(p2>0){pg.beginPath();pg.moveTo(pgW-120,y+120);pg.lineTo(lerp(pgW-120,120,p2),lerp(y+120,pgH-140,p2));pg.stroke()}}pt.needsUpdate=true}
const S1=1.5,pgeo=new THREE.PlaneGeometry(A4W*S1,A4H*S1,30,40);{const p=pgeo.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k)/(A4W*S1/2),y=p.getY(k)/(A4H*S1/2);p.setZ(k,.02+.10*Math.max(0,x*.6-y*.8-.35)**2+.05*Math.max(0,-x-.4)**2)}pgeo.computeVertexNormals()}
const page=new THREE.Mesh(pgeo,new THREE.MeshStandardMaterial({map:pt,color:PWh,roughness:.88,side:2}));page.castShadow=page.receiveShadow=true;page.rotation.x=-Math.PI/2;page.position.set(PX,.03,0);sc.add(page);
const under=new THREE.Group();for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(A4W*S1,.012,A4H*S1),mats(i+1));m.position.set((R()-.5)*.35,-.0+.002*i,(R()-.5)*.35);m.rotation.y=(R()-.5)*.2;m.receiveShadow=true;under.add(m)}under.position.set(PX,0,0);sc.add(under);

/* ---------- station 2: phone ---------- */
const FX=18,ph=new THREE.Group();sc.add(ph);
const body=new THREE.Mesh(new RoundedBoxGeometry(2.36,4.96,.2,6,.1),new THREE.MeshPhysicalMaterial({color:0x15161a,metalness:.6,roughness:.3,clearcoat:1}));body.castShadow=true;ph.add(body);
const full=[];for(let i=0;i<5;i++)full.push(await img(`tex/full${i}.png`));
const[sc2,sg2]=mk(780,1688),st=ctex(sc2);let skey='';
const YA4=1230,YCROP=2067,YRES=2470,YINV=4067;
function screen(k,y,tap,ring=0){const key=[k,y|0,ring.toFixed(2),tap?.map(v=>v.toFixed(2))].join();if(key===skey)return;skey=key;const g=sg2;g.save();g.clearRect(0,0,780,1688);g.beginPath();g.roundRect(0,0,780,1688,70);g.clip();g.fillStyle='#fff';g.fillRect(0,0,780,1688);g.drawImage(full[k],0,-y+76);g.fillStyle='#fff';g.fillRect(0,0,780,76);
 if(tap){const[tx_,ty,p]=tap;g.fillStyle=`rgba(20,30,60,${.38*(1-p)})`;g.beginPath();g.arc(tx_,ty-y+76,30+70*out(p),0,7);g.fill();g.fillStyle=`rgba(255,255,255,${.75*(1-p)})`;g.beginPath();g.arc(tx_,ty-y+76,34,0,7);g.fill()}
 if(ring>0){g.strokeStyle='#e01020';g.lineWidth=13;g.lineCap='round';g.beginPath();g.ellipse(110,2478-y+76,105,62,-.06,-2.2,-2.2+6.6*ring);g.stroke()}
 g.fillStyle='#111';g.font='700 28px Poppins';g.fillText('9:41',60,50);g.fillStyle='#000';g.beginPath();g.roundRect(300,18,180,44,22);g.fill();g.restore();st.needsUpdate=true}
const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.22,2.22*1688/780),new THREE.MeshBasicMaterial({map:st,transparent:true,toneMapped:false}));scr.position.z=.103;ph.add(scr);
const deco=new THREE.Group();for(let i=0;i<5;i++){const m=new THREE.Mesh(sg,mats(i+2));m.position.set((i%2?1.9:-2)+(R()-.5)*.6,.01+i*.012,(i-2)*1.5);m.rotation.y=(R()-.5)*1.2;m.castShadow=m.receiveShadow=true;deco.add(m)}deco.position.x=FX;sc.add(deco);

/* ---------- station 3: four labels, one sheet ---------- */
const LX=27,LW=3.7,LH=LW*lab[0].height/lab[0].width;
const lt=ctex(lab[0]);const blank=new THREE.Mesh(new THREE.BoxGeometry(LW,.02,LH),new THREE.MeshStandardMaterial({color:0xfaf8f2,roughness:.9}));blank.position.set(LX,.012,0);blank.castShadow=blank.receiveShadow=true;sc.add(blank);
const quad=[0,1,2,3].map(i=>{const u=i%2,v=i>>1,g=new THREE.PlaneGeometry(LW/2,LH/2,10,10);const q=g.attributes.uv;for(let k=0;k<q.count;k++)q.setXY(k,(q.getX(k)+u)/2,(q.getY(k)+1-v)/2);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:lt,color:PWh,roughness:.88,side:2}));m.castShadow=true;m.receiveShadow=true;m.userData={x:LX+(u?1:-1)*LW/4,z:(v?1:-1)*LH/4,u,v};sc.add(m);return m});
const qland=[.10,.36,.62,.88].map(o=>at('a5',o));
/* ---------- station 4: the cut-off invoices ---------- */
const IX=36,inG=[];for(let i=0;i<9;i++){const h=A4H*.56,g=new THREE.PlaneGeometry(A4W,h,16,12);const q=g.attributes.uv,p=g.attributes.position;for(let k=0;k<q.count;k++){q.setY(k,q.getY(k)*.56);const x=p.getX(k)/A4W*2,y=p.getY(k)/h*2;p.setZ(k,.05*(x*x)*hash(i)+.05*Math.max(0,y*x)*hash(i+4))}g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tops[i%8].map,color:PWh,roughness:.9,side:2}));m.castShadow=m.receiveShadow=true;m.userData=[[-1.0,-2.3,.35],[1.15,-2.0,-.25],[-1.1,2.4,-.3],[1.1,2.2,.4],[-1.25,.3,.2],[1.25,.35,-.15],[0,-1.1,-.12],[.1,1.35,.15],[0,.15,-.05]][i];sc.add(m);inG.push(m)}
/* ---------- station 5: labels + invoices, same order ---------- */
const OX=45;
const badge=(im,pts,q)=>{const[c,g]=mk(im.width,im.height);g.drawImage(im,0,0);pts.forEach(([x,y],i)=>{const k=back(cl(q*4-i*.5));if(k<=0)return;g.save();g.translate(x*im.width,y*im.height);g.scale(k,k);g.fillStyle='#e01020';g.beginPath();g.arc(0,0,118,0,7);g.fill();g.fillStyle='#fff';g.font='900 160px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText(i+1,0,10);g.restore()});return c};
const lb0=ctex(badge(lab[0],[],0)),lb1=ctex(badge(lab[0],[[.41,.36],[.91,.36]],9)),ib0=ctex(badge(ivi[0],[],0)),ib1=ctex(badge(ivi[0],[[.84,.33],[.84,.83]],9));
const lm=new THREE.Mesh(new THREE.BoxGeometry(LW*.94,.02,LH*.94),[side,side,new THREE.MeshStandardMaterial({map:lb0,color:PWh,roughness:.9}),side,side,side]);lm.position.set(OX,.02,-1.75);lm.rotation.y=.05;
const im_=new THREE.Mesh(new THREE.BoxGeometry(A4W*1.22,.02,A4H*1.22),[side,side,new THREE.MeshStandardMaterial({map:ib0,color:PWh,roughness:.9}),side,side,side]);[lm,im_].forEach(m=>{m.castShadow=m.receiveShadow=true;sc.add(m)});
const ord=at('a6',1.55);

lg('stations');const seq=async(d,n)=>{const a=[];for(let i=1;i<=n;i++)a.push(await img(`foot/${d}/${String(i).padStart(3,'0')}.jpg`));return a};
const tape=await seq('tape',90),paperC=await seq('paper',80),woman=await seq('woman',46);

/* ---------- camera ---------- */
lg('clips');const K0=[ /* pile */
[c1-.3,.4,11.5,2.6, 0,.3,0,.20],[c1+.5,.2,10.0,2.6, 0,.3,-.1,.03,out],[c2-.12,-.2,8.6,3.6, 0,.45,-.1,-.05,lin],
[c2+.28,-4.6,3.9,7.6, 0,.75,0,.04,io],[at('d1',1.05),-3.2,3.3,7.6, 0,.8,0,.02,lin],[gal-.03,-1.9,3.0,6.9, 0,.85,0,-.02,lin],
[gal+.16,-.5,5.2,9.6, 0,.7,0,.10,out],[slam-.22,.3,4.8,9.0, 0,.4,0,.04,lin],[slam+.03,1.0,4.4,7.0, 0,.1,-.1,-.03,out],[c3,1.3,4.0,6.4, 0,.1,-.1,-.02,lin]];
const K1=[[c4-.1,PX-.8,3.2,1.0, PX,0,-1.4,.25],[c4+.32,PX-.25,6.6,.2, PX,0,-.75,.03,out],[at('a3',1.9),PX+.1,6.1,.0, PX,0,-.8,-.02,lin],
[at('a3',2.3),PX+.05,6.6,1.7, PX,0,.75,.04,io],[inv-.02,PX,6.3,1.7, PX,0,.8,.02,lin],[inv+.14,PX,7.9,.4, PX,0,.1,0,out],[c6+.3,PX,7.8,.4, PX,0,.1,0,lin]];
const K2=[[c6-.1,FX-.8,6.2,3.6, FX,.2,-.7,.10],[at('a4',.9),FX-.35,5.5,2.7, FX,.2,-.15,.03,out],[at('a4',1.9),FX+.1,4.7,2.3, FX,.2,.2,-.03,io],[at('a4',2.45),FX-.12,4.7,2.1, FX-.2,.2,.2,-.02,io],[c7,FX-.15,4.3,1.9, FX-.22,.2,.1,0,lin]];
const K3=[[c7-.1,LX,11.5,1.0, LX,0,0,-.3],[qland[0],LX,9.4,1.2, LX,0,0,-.04,out],[qland[3],LX,8.5,1.0, LX,0,0,.03,lin],[c8+.2,LX,7.9,.9, LX,0,0,.02,out]];
const K4=[[c9-.1,IX,8.9,1.2, IX,0,.1,-.22],[c9+.4,IX,7.4,1.3, IX,0,.1,.0,out],[c10,IX,6.2,1.0, IX,0,.1,.06,lin]];
const K5=[[c10-.1,FX+.9,5.4,3.3, FX,.2,.5,-.12],[at('a6',.4),FX+.3,4.5,2.6, FX,.2,.5,-.02,out],[c10b+.05,FX+.2,4.0,2.4, FX,.2,.5,0,lin]];
const K6=[[c10b-.05,OX+.5,9.6,2.0, OX,0,.5,.14],[c10b+.4,OX+.1,8.5,1.5, OX,0,.45,.02,out],[c11,OX-.1,8.0,1.3, OX,0,.42,-.02,lin]];
const K7=[[c11-.1,FX-.6,7.0,6.8, FX,1.1,-.75,-.10],[c11+.35,FX-.1,6.6,6.3, FX,1.1,-.65,.0,out],[fin,FX+.15,6.2,6.0, FX,1.1,-.65,.01,lin]];
const scenes=[[0,'tape'],[c1,K0],[c3,'woman'],[c4,K1],[c6,K2],[c7,K3],[c8,'paper'],[c9,K4],[c10,K5],[c10b,K6],[c11,K7],[c12,'tapeEnd']];
const scn=t=>{let i=0;while(i<scenes.length-1&&t>=scenes[i+1][0])i++;return i};
const shocks=[[gal,.13],[slam,.24],[inv+.02,.10],...qland.map((q,i)=>[q,i==3?.11:.05]),[c10b+.2,.10],[ord,.05]];
function pose(t,K){let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1],e=(b[8]||io)(cl((t-a[0])/(b[0]-a[0])));const v=[];for(let k=1;k<8;k++)v.push(lerp(a[k],b[k],e));
 const n=(f,s)=>Math.sin(t*f+s)+.5*Math.sin(t*f*2.3+s*2);v[0]+=n(2.1,1)*.016;v[1]+=n(1.7,2)*.012;v[3]+=n(1.9,4)*.012;v[5]+=n(2.4,5)*.012;v[6]+=n(1.3,3)*.004;
 for(const[s,m]of shocks)if(t>=s){const d=t-s,q=m*Math.exp(-d*9);v[0]+=q*Math.sin(d*75);v[3]+=q*Math.cos(d*68);v[5]+=q*Math.sin(d*83);v[6]+=q*.35*Math.sin(d*60)}return v}
function setCam(t,K){const v=pose(t,K);cam.position.set(v[0],v[1],v[2]);cam.up.set(0,1,-1).normalize();cam.lookAt(v[3],v[4],v[5]);cam.rotateZ(v[6]);sun.target.position.set(v[3],0,v[5]);sun.position.set(v[3]-5.4,6.8,v[5]-3.0)}

const npile=t=>{let n=0;while(n<N&&landT(n)<=t)n++;return n};
function world(t,i){const K=scenes[i][1];
 st0.visible=K===K0;page.visible=under.visible=K===K1;ph.visible=deco.visible=K===K2||K===K5||K===K7;blank.visible=K===K3;quad.forEach(q=>q.visible=K===K3);inG.forEach(q=>q.visible=K===K4);lm.visible=im_.visible=K===K6;
 if(K===K0){pile.forEach((m,i)=>{const u=m.userData,s=landT(i),q=pr(t,s-.42,s);const y0=th*(i+.5);m.visible=t>s-.42;let x=u.x+(1-q)*(hash(i+3)-.5)*7,z=u.z+(1-q)*(hash(i+6)-.5)*7,y=lerp(4.6,y0,q*q*(3-2*q)),rx=(1-q)*(hash(i)*3-1.5),ry=u.r+(1-q)*(hash(i+1)*3-1.5),rz=(1-q)*(hash(i+2)*3-1.5);
   if(t>gal){const d=t-gal,a=hash(i*3.1)*6.283,sp=5+hash(i+11)*8;x+=Math.cos(a)*sp*d;z+=Math.sin(a)*sp*d-1.5*d;y+=(3+hash(i+5)*8+i*.05)*d-7*d*d;rx=d*(hash(i)-.5)*18;ry+=d*(hash(i+8)-.5)*12;rz=d*(hash(i+9)-.5)*18;if(d>.95)m.visible=false;if(y<.02)y=.02}
   m.position.set(x,y,z);m.rotation.set(rx,ry,rz)});
  const q=pr(t,slam-.2,slam);fewG.visible=t>slam-.2;let y=lerp(5.5,0,q*q),sq=1;if(t>slam){const d=t-slam;sq=1-Math.exp(-d*12)*Math.cos(d*32)*.4}fewG.position.y=y;fewG.scale.set(1.25,1.25*sq,1.25);fewG.rotation.set((1-q)*.6,.16,0)}
 if(K===K1)drawPg(t);
 if(K===K2){ph.position.set(FX,.14,.1);ph.rotation.set(-Math.PI/2,0,lerp(.10,-.05,pr(t,c6,c7)));
  const f=at('a4',.45),ta=at('a4',1.12),tc=at('a4',2.18),r=tc+.13;const y1=io(pr(t,ta+.22,tc-.12))*(YCROP-1190),y2=y1+(t>r?out(pr(t,r,r+.22))*(YRES-900-y1):0);
  let tap=null;for(const[s,x,y]of[[f-.12,390,800],[ta,390,YA4],[tc,390,YCROP]])if(t>=s&&t<s+.3)tap=[x,y,(t-s)/.3];
  screen(t<f?0:t<ta+.04?1:t<r?2:3,t<r?y1:y2,tap,out(pr(t,r+.16,r+.36)))}
 if(K===K3)quad.forEach((m,i)=>{const u=m.userData,s=qland[i],q=pr(t,s-.3,s),e=1-q*q;m.position.set(u.x+(u.u?1:-1)*e*4.5,.03+e*2.8,u.z+(u.v?1:-1)*e*5);m.rotation.set(-Math.PI/2+e*(u.v?1.2:-1.2),e*(u.u?1:-1)*.9,e*(u.u?-2:2));m.visible=q>0});
 if(K===K4)inG.forEach((m,i)=>{const[x,z,r]=m.userData,s=c9-.12+i*.06,q=pr(t,s-.3,s),e=1-out(q);m.visible=q>0;m.position.set(IX+x+e*(hash(i)-.5)*3,.02+i*.014+e*3.4,z*.82+e*1.5);m.rotation.set(-Math.PI/2+e*(hash(i+2)-.5)*2.4,e*(hash(i+5)-.5)*2,r+e*1.2)});
 if(K===K5){ph.position.set(FX,.14,.1);ph.rotation.set(-Math.PI/2,0,lerp(-.06,.03,pr(t,c10,c10b)));const s=at('a6',.42);screen(3,YINV-1130,t>=s&&t<s+.3?[390,YINV,(t-s)/.3]:null)}
 if(K===K6){const s=c10b+.2,q=pr(t,s-.24,s);im_.position.set(OX+.05,.02+(1-q*q)*4,1.72);im_.rotation.set((1-q)*.9,-.04+(1-q)*.7,(1-q)*.5);const o=t>=ord;lm.material[2].map=o?lb1:lb0;im_.material[2].map=o?ib1:ib0}
 if(K===K7){ph.position.set(FX,1.14,.15);ph.rotation.set(-Math.PI/2+.42,0,lerp(.10,-.05,pr(t,c11,fin)));screen(0,0,null)}
}
/* ---------- captions ---------- */
const C=[];const cap=(n,arr)=>arr.forEach(([o,txt],i)=>C.push({s:at(n,o)-.04,e:i<arr.length-1?at(n,arr[i+1][0])-.04:end(n)+.05,txt,f:n[0]==='d'}));
cap('d1',[[.07,'100 order...'],[.91,'toh *100* paper!']]);
C.push({s:gal-.02,e:at('a2',.80),txt:'*GALAT!*'});C.push({s:at('a2',.82),e:slam-.12,txt:'sirf...'});
cap('d2',[[.07,'*25?!*'],[.55,'*KAISE?*']]);
cap('a3',[[.07,'har page pe'],[.63,'*label* sirf upar hai'],[1.95,'neeche...'],[2.63,'poora *INVOICE!*']]);
cap('a4',[[.07,'*PDF* daalo'],[.95,'*A4* chuno'],[1.98,'aur *CROP* dabao']]);
cap('a5',[[.07,'1 page pe'],[.75,'*4 LABEL!*']]);
cap('d3',[[.07,'matlab mahine ke'],[1.15,'*2,000* paper bach gaye?!']]);
cap('d4',[[.07,'ruko...'],[.63,'aur mere *INVOICE?*']]);
cap('a6',[[.07,'woh bhi *milenge*'],[.79,'*alag* file mein'],[1.55,'*usi order* mein']]);
const o=document.getElementById('o'),G=o.getContext('2d');
const grain=[0,1,2,3].map(()=>{const[c,g]=mk(270,480);const d=g.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=16}g.putImageData(d,0,0);return c});
const vig=(()=>{const[c,g]=mk(W,H);const r=g.createRadialGradient(W/2,H/2,H*.33,W/2,H/2,H*.64);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(0,0,0,.40)');g.fillStyle=r;g.fillRect(0,0,W,H);return c})();
function words(txt){const a=[];txt.split('*').forEach((s,i)=>s.trim().split(/\s+/).filter(Boolean).forEach(x=>a.push([x,i%2])));return a}
function rich(txt,y,size,sc,f){if(sc<=0)return;G.save();G.translate(W/2,y);G.scale(sc,sc);G.textAlign='left';G.textBaseline='middle';G.font=`900 ${size}px Poppins`;G.lineJoin='round';
 const ws=words(txt),sp=size*.26;const lines=[[]];let x=0;for(const q of ws){const wd=G.measureText(q[0]).width;if(x+wd>900&&x){lines.push([]);x=0}lines.at(-1).push([...q,wd]);x+=wd+sp}
 lines.forEach((l,j)=>{const tw=l.reduce((a,q)=>a+q[2]+sp,-sp);let px=-tw/2,py=(j-(lines.length-1)/2)*size*1.14;for(const q of l){G.lineWidth=size*.24;G.strokeStyle='#0b0b0d';G.shadowColor='rgba(0,0,0,.5)';G.shadowBlur=18;G.shadowOffsetY=6;G.strokeText(q[0],px,py);G.shadowColor='transparent';G.fillStyle=q[1]?'#ffd91a':f?'#ffd3e4':'#fff';G.fillText(q[0],px,py);px+=q[2]+sp}});G.restore()}
const note=(s,y,a=1)=>{G.save();G.globalAlpha=a;G.font='700 38px Poppins';G.textAlign='center';const w=G.measureText(s).width+56;G.fillStyle='rgba(10,10,12,.80)';G.beginPath();G.roundRect(W/2-w/2,y-46,w,66,33);G.fill();G.fillStyle='#fff';G.fillText(s,W/2,y);G.restore()};
const pop=(t,s,d=.16)=>back(pr(t,s,s+d));
function hook(k=1){rich('ROZ *100* ORDER',310,102,k);rich('kitne *PAPER?*',440,116,k)}
function overlay(t){
 G.globalAlpha=1;G.drawImage(vig,0,0);G.globalCompositeOperation='overlay';G.drawImage(grain[Math.floor(t*30)%4],0,0,W,H);G.globalCompositeOperation='source-over';
 if(t<c2)hook(t>=at('a1',2.67)?1+.16*Math.exp(-(t-at('a1',2.67))*9):1);
 if(t>=c1+.14&&t<gal){const n=Math.max(1,npile(t));rich(`*${n}*`,t<c2?1400:360,t<c2?190:300,1+(n==100?.25*Math.exp(-(t-LAND1)*8):0));if(t>=c2)rich('PAPER',560,96,1)}
 {const h=at('a2',.80);if(t>=h&&t<slam){const u=(t-h)/(slam-h);rich('*?*',430,470,pop(t,h,.2)*(1+.35*u+.06*Math.sin(t*38)*u))}}
 if(t>=slam&&t<c3){rich('*25*',400,470,1+.9*Math.exp(-(t-slam)*16));rich('paper',1400,130,pop(t,slam+.06))}
 for(const c of C)if(t>=c.s&&t<c.e)rich(c.txt,1400,c.txt.length<12?122:92,.82+.18*pop(t,c.s,.11),c.f);
 if(t>=qland[3]&&t<c8)rich('100 LABEL = *25 PAGE*',330,86,pop(t,qland[3]));
 if(t>=at('d3',1.15)&&t<c9)note('100 label roz × 30 din, sirf label print',1580);
 if(t>=c11&&t<c12){rich('*FREE* tool',290,130,pop(t,at('a7',.2)));if(t>=at('a7',.75))rich('link in *bio*',1400,130,pop(t,at('a7',.75)));note('@mee.ship',1580,pr(t,at('a7',.4),at('a7',.7)))}
 if(t>=c12+.1)hook(pop(t,c12+.1,.14));
 const fl=(s,d,a,c='255,255,255')=>{if(t>=s&&t<s+d){G.fillStyle=`rgba(${c},${a*(1-(t-s)/d)})`;G.fillRect(0,0,W,H)}};fl(gal,.16,.55,'255,30,30');fl(slam,.12,.7);fl(c3,.1,.4);
}
/* ---------- frames ---------- */
function clip(a,i,z,cy=.45){G.save();G.translate(W/2,H*cy);G.scale(z,z);G.drawImage(a[cl(Math.round(i),0,a.length-1)],-W/2,-H*cy,W,H);G.restore()}
const T0=16; /* tape frame at t=0, so the last frames run into the first */
function base(t,i,n=1){const k=scenes[i][1];
 if(k==='tape')return clip(tape,T0+t*30,1.04+.05*t);
 if(k==='tapeEnd')return clip(tape,T0+(t-fin)*30,1.04+.05*(t-fin));
 if(k==='woman'){const u=(t-c3)/(c4-c3);return clip(woman,(t-c3)*30,1.06+.12*u+.35*Math.exp(-(t-c3)*14),.4)}
 if(k==='paper'){const u=(t-c8)/(c9-c8);return clip(paperC,4+(t-c8)*19,1.05+.10*u+(t>at('d3',1.15)?.10*Math.exp(-(t-at('d3',1.15))*8):0),.4)}
 for(let j=0;j<n;j++){const q=t+j/n/60;setCam(q,k);world(q,i);ren.render(sc,cam);G.globalAlpha=1/(j+1);G.drawImage(ren.domElement,0,0)}G.globalAlpha=1}
const TR=[[c1,.24,'whipL'],[c3,.10,'cut'],[c4,.24,'zoom'],[c6,.42,'slice'],[c7,.26,'zoom'],[c8,.34,'wipe'],[c9,.16,'glitch'],[c10,.24,'whipU'],[c10b,.22,'whipL'],[c11,.30,'spin'],[c12,.24,'whipU']];
const[ca,ga]=mk(W,H),[cb,gb]=mk(W,H);let caKey=-1;const[cs,gs]=mk(W,H);
const sheetC=(()=>{const[c,g]=mk(1500,2120);g.drawImage(src[1],0,0,1500,2120);return c})();
const CUTY=(()=>{setCam(c6,K1);const v=new THREE.Vector3(PX,.03,A4H*S1*(.44-.5));cam.updateMatrixWorld();v.project(cam);return (1-v.y)/2*H})();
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
lg('setup');window.frame=(t,blur=true)=>{t=cl(t,0,fin);G.globalAlpha=1;const tr=TR.find(q=>t>=q[0]&&t<q[0]+q[1]);if(tr)trans(t,tr);else{const i=scn(t),K=scenes[i][1];let n=1;if(blur&&Array.isArray(K)){const a=pose(t,K),b=pose(t+1/60,K);const mv=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])+Math.hypot(a[3]-b[3],a[5]-b[5])+Math.abs(a[6]-b[6])*3;n=mv>.3?7:mv>.1?5:mv>.045?3:1;if(n<4&&((t>gal&&t<gal+.6)||(t>slam-.2&&t<slam)||(K===K3&&t<qland[3])||(K===K4&&t<c9+.45)))n=4;if(n<3&&K===K0&&t<LAND1)n=3}base(t,i,n)}overlay(t);return o.toDataURL('image/jpeg',.93)};
window.meta={total:fin,c1,c2,gal,slam,c3,c4,inv,c6,c7,c8,c9,c10,c10b,c11,c12,qland,ord,LAND0,LAND1,CUTY};window.ready=1;
