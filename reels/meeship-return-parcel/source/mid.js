/* ---------- cues ---------- */
const sw=.42,c2=at('w11',.66),land=end('w11')+.10,c3=at('m11',-.02),c4=at('m11',1.12),sh=at('m12',-.02),c5=at('m12',.10),rec=at('m12',1.50),s1=at('m4',.04),s3=at('m4',.66),nc=at('m4',1.36),c6=at('a11',-.08),sup=at('a11',1.30),pkk=at('a11',1.64),wrg=at('a11',1.96),frm=at('a12',-.06),f1=at('a12',.66),f2=at('a12',1.12),f3=at('a12',1.32),c11=at('a12',1.60),day=at('a12',1.76),c14=at('w4',-.08),c7=at('m15',-.06),kh=at('m15',.20),lbs=at('m15',.90),c8=at('m16',-.08),tapS=at('m16',1.24),c9=at('m17',-.06),srt=at('m17',.36),rk=[at('m17',2.02),at('m17',.66),at('m17',1.52)],c12=at('m8',-.10),ty=at('m8',1.58),fin=TL.END,c13=fin-.34;
//==//
P.R=['📦','RETURN','#d81f2f'];
/* ---------- station A: a return box that really opens ---------- */
const A0=new THREE.Group();sc.add(A0);const BW=2.1,BH=1.25,BD=1.6,TH=.03;
const mS=new THREE.MeshStandardMaterial({map:ctex(kraft),roughness:.9});
const flapT=k=>{const[c,g]=mk(800,305);g.drawImage(kraft,0,0,800,305);g.fillStyle='rgba(238,222,182,.85)';const y=k?0:245;g.fillRect(0,y,800,60);g.fillStyle='rgba(70,40,10,.45)';g.fillRect(0,k?0:301,800,4);return ctex(c)};
const add=(p,geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const wx=new THREE.BoxGeometry(BW,BH,TH),wz=new THREE.BoxGeometry(TH,BH,BD);
const bx=new THREE.Group();A0.add(bx);add(bx,wx,mS,0,BH/2,BD/2);add(bx,wx,mS,0,BH/2,-BD/2);add(bx,wz,mS,BW/2,BH/2,0);add(bx,wz,mS,-BW/2,BH/2,0);add(bx,new THREE.BoxGeometry(BW,TH,BD),mS,0,TH/2,0);
const flap=k=>{const gr=new THREE.Group();gr.position.set(0,BH+(k?.003:0),k?BD/2:-BD/2);const top=new THREE.MeshStandardMaterial({map:flapT(k),roughness:.85});add(gr,new THREE.BoxGeometry(BW,TH,BD/2),[mS,mS,top,mS,mS,mS],0,TH/2,k?-BD/4:BD/4);bx.add(gr);return gr};
const fB=flap(0),fF=flap(1);
const side=s=>{const gr=new THREE.Group();gr.position.set(s*BW/2,BH-.03,0);add(gr,new THREE.BoxGeometry(.6,.025,BD*.94),mS,-s*.3,0,0);bx.add(gr);return gr};const sL=side(-1),sR=side(1);
const lb=paper(labelC('R',0),.92,1.09,{polygonOffset:true,polygonOffsetFactor:-2});lb.position.set(.42,.62,BD/2+.022);bx.add(lb);
const st0=stampM(fF,'RETURN','#d40f1f',1.6);
const brickT=(()=>{const[c,g]=mk(640,320);g.fillStyle='#a8452c';g.fillRect(0,0,640,320);for(let k=0;k<5200;k++){const v=R();g.fillStyle=v>.66?`rgba(230,140,100,${R()*.28})`:v>.33?`rgba(70,20,10,${R()*.30})`:`rgba(190,175,160,${R()*.16})`;const s=1+R()*R()*13;g.beginPath();g.arc(R()*640,R()*320,s*.5,0,7);g.fill()}return c})();
const bump=new THREE.CanvasTexture(brickT);const mB=new THREE.MeshStandardMaterial({map:ctex(brickT),bumpMap:bump,bumpScale:3.2,roughness:.97});
const brick=new THREE.Group();{const g=new RoundedBoxGeometry(1.36,.46,.68,4,.045),p=g.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),q=(vn(x*7+9,z*7+y*5)-.5)*.035;p.setXYZ(k,x+q,y+q*.6,z+q)}g.computeVertexNormals();add(brick,g,mB,0,0,0);
 const[c,h]=mk(640,300);h.drawImage(brickT,0,0,640,300);h.fillStyle='rgba(50,12,5,.55)';h.fillRect(0,0,640,300);h.globalCompositeOperation='destination-in';h.beginPath();h.roundRect(10,10,620,280,46);h.fill();const m=new THREE.Mesh(new THREE.PlaneGeometry(.98,.40),new THREE.MeshStandardMaterial({map:ctex(c),transparent:true,roughness:1}));m.rotation.x=-Math.PI/2;m.position.y=.236;brick.add(m)}
A0.add(brick);
const cardC=(()=>{const[c,g]=mk(900,680);g.fillStyle='#ffe3ef';g.fillRect(0,0,900,680);g.fillStyle='#ef4f9b';g.fillRect(0,0,900,150);g.textAlign='center';g.fillStyle='#fff';g.font='900 104px Poppins';g.fillText('BHEJA THA',450,113);emo(g,'👗',240,410,330);g.fillStyle='#1a1a1e';g.font='900 128px Poppins';g.fillText('KURTI',640,455);return c})();
const card=paper(cardC,1.75,1.32);A0.add(card);
const chG=[...Array(46)].map((_,i)=>{const m=new THREE.Mesh(new THREE.TetrahedronGeometry(.03+hash(i+3)*.075),mB);m.castShadow=true;A0.add(m);return m});
const peanut=[...Array(26)].map((_,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.20,.13,3,1),new THREE.MeshStandardMaterial({color:i%3?0xfaf3e2:0xe8d2a6,side:2,roughness:.9}));m.castShadow=true;A0.add(m);return m});

/* ---------- station G: seven days ---------- */
const GX=10,G0=new THREE.Group();G0.position.x=GX;sc.add(G0);
const calC=(()=>{const[c,g]=mk(1000,1060);g.fillStyle='#fdfdf8';g.fillRect(0,0,1000,1060);g.fillStyle='#d81f2f';g.fillRect(0,0,1000,230);g.textAlign='center';g.fillStyle='#fff';g.font='900 128px Poppins';g.fillText('CLAIM',500,162);g.fillStyle='#15151a';g.font='900 640px Poppins';g.fillText('7',500,770);g.font='900 170px Poppins';g.fillStyle='#d81f2f';g.fillText('DIN',500,980);return c})();
const cal=paper(calC,3.0,3.18);G0.add(cal);const gcoin=[...Array(24)].map(()=>{const m=new THREE.Mesh(coinG,[cM,cF,cF]);m.castShadow=true;sc.add(m);return m});
/* a plain sketch of the claim steps, not Meesho's real screen */
function claimS(n,k,tp){const key=['c',n,k,tp?.toFixed(2)].join();if(key===skey)return;skey=key;const g=sg2;g.save();g.clearRect(0,0,780,SH);g.beginPath();g.roundRect(0,0,780,SH,66);g.clip();g.fillStyle='#f4f5f9';g.fillRect(0,0,780,SH);g.fillStyle='#fff';g.fillRect(0,0,780,190);g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#111';g.font='700 28px Poppins';g.fillText('9:41',50,46);g.fillStyle='#000';g.beginPath();g.roundRect(300,16,180,40,20);g.fill();
 const row=(y,x,on,h=170)=>{g.fillStyle=on?'#ffe94d':'#fff';g.strokeStyle=on?'#15151a':'#dfe2ea';g.lineWidth=on?8:4;g.beginPath();g.roundRect(40,y,700,h,34);g.fill();g.stroke();g.fillStyle='#15151a';g.font=`${on?900:700} 58px Poppins`;g.fillText(x,80,y+h/2+20,620)};
 if(n<2){const L=n?['Damaged product','Wrong product','Product missing']:['Orders','Returns','Payments','Support'],q=n?1:3;L.forEach((x,i)=>row(250+i*215,x,k&&i===q));if(tp!=null&&tp<1){g.fillStyle=`rgba(230,20,50,${.6*(1-tp)})`;g.beginPath();g.arc(560,250+q*215+85,46+80*out(tp),0,7);g.fill()}}
 else{g.fillStyle='#5a6070';g.font='700 42px Poppins';g.fillText('Sub-order number',50,262);row(285,'SAMPLE 1001',false,130);['Unboxing video','Product photo','Label photo'].forEach((x,i)=>{const y=460+i*190,on=k>i;g.fillStyle=on?'#dff7e8':'#fff';g.strokeStyle=on?'#0fa958':'#c9cedb';g.lineWidth=on?8:4;g.setLineDash(on?[]:[18,14]);g.beginPath();g.roundRect(40,y,700,160,34);g.fill();g.stroke();g.setLineDash([]);g.fillStyle=on?'#0fa958':'#c9cedb';g.beginPath();g.arc(120,y+80,42,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=11;g.lineCap=g.lineJoin='round';g.beginPath();if(on){g.moveTo(100,y+80);g.lineTo(115,y+96);g.lineTo(142,y+62)}else{g.moveTo(120,y+60);g.lineTo(120,y+100);g.moveTo(100,y+80);g.lineTo(140,y+80)}g.stroke();g.fillStyle='#15151a';g.font='800 54px Poppins';g.fillText(x,190,y+99)});g.fillStyle=k>2?'#15151a':'#b8bdc9';g.beginPath();g.roundRect(40,1050,700,140,40);g.fill();g.textAlign='center';g.fillStyle='#fff';g.font='900 60px Poppins';g.fillText('SUBMIT',390,1142)}
 g.restore();st.needsUpdate=true}
//==//
const tape=await seq('tape',90);

/* ---------- camera ---------- */
const KA=[[-.6,1.4,6.2,8.6,0,.9,.6,.07],[.30,.55,5.2,7.4,0,.75,.75,.0,out],[sw+.12,.2,5.0,6.9,0,.75,.7,.03,out],[c2,.1,4.8,6.6,0,.75,.7,.0,lin]];
const KB=[[c2-.05,.2,4.3,4.6,0,1.2,0,-.06],[c2+.34,.1,4.4,8.2,0,1.75,.4,.03,out],[land-.18,-.2,4.5,7.7,0,1.7,.6,-.03,lin],[land+.12,-.15,3.9,6.6,0,.45,1.3,.05,io],[c3-.02,.0,3.7,6.3,0,.4,1.4,.02,lin],[c3+.16,.5,1.9,4.7,.05,.32,1.75,-.12,out],[c4,-.35,1.7,4.4,.03,.32,1.75,.05,lin]];
const KR=[[c4,-.35,1.7,4.4,.03,.32,1.75,.05],[c4+.30,-.7,4.4,7.8,0,1.2,.5,-.04,io],[sh,.0,4.6,7.6,0,.8,.6,.02,io],[c5,.15,4.5,7.4,0,.8,.6,.0,lin]];
const KV=[[c5,.15,4.5,7.4,0,.8,.6,0],[rec,-.05,4.3,6.8,0,.8,.6,0,io],[s1-.14,.1,3.9,6.3,.1,.75,.6,0,io],[s1+.18,.55,1.35,3.7,.42,.62,.8,.02,io],[s3-.10,.48,1.4,3.45,.42,.62,.8,.0,lin],[s3+.34,.2,5.6,3.6,0,.7,-.05,.0,io],[c6,.0,5.0,3.0,0,.6,-.05,.0,lin]];
const KP=[[c6-.1,FX-1.4,6.8,4.4,FX,.6,0,.24],[c6+.3,FX-.25,6.0,4.9,FX,.95,.35,.03,out],[sup-.04,FX-.1,5.8,4.7,FX,.95,.4,.0,lin],[sup+.10,FX,5.2,4.4,FX,.9,.55,-.03,out],[pkk-.02,FX,5.1,4.3,FX,.9,.55,-.03,lin],[pkk+.12,FX+.2,5.9,4.7,FX,.95,.3,.04,out],[wrg,FX+.1,5.7,4.6,FX,.95,.3,.02,lin],[wrg+.12,FX,5.1,4.2,FX,.95,.2,-.03,out],[frm,FX,5.0,4.1,FX,.95,.2,-.02,lin],[frm+.16,FX-.2,6.0,4.9,FX,.95,.35,.03,out],[c11,FX+.15,5.6,4.6,FX,.95,.35,-.02,lin]];
const KS=[[c7-.1,CX+.5,10.6,1.8,CX,0,.15,.12],[c7+.24,CX,8.9,1.5,CX,0,.1,.0,out],[kh,CX,8.7,1.5,CX,0,.1,.02,lin],[kh+.12,CX,8.2,1.4,CX,0,.1,-.05,out],[lbs-.02,CX,8.0,1.4,CX,0,.1,.0,lin],[lbs+.20,CX-.62,5.6,.6,CX-.62,0,-1.25,.05,out],[c8,CX-.62,5.1,.4,CX-.62,0,-1.25,-.02,lin]];
const KT=[[c8-.1,FX-1.4,6.8,4.4,FX,.6,0,.24],[c8+.3,FX-.2,5.9,4.8,FX,.9,.40,.03,out],[tapS-.04,FX,5.6,4.7,FX,.85,.45,.0,lin],[tapS+.14,FX+.05,4.6,4.0,FX,.85,.65,-.03,out],[c9,FX+.05,4.4,3.9,FX,.85,.65,.0,lin]];
const KQ=[[c9-.1,CX-.5,9.6,1.7,CX,0,.1,-.10],[c9+.24,CX,8.9,1.5,CX,0,.1,.0,out],[rk[1]-.03,CX,8.6,1.4,CX,0,.1,.01,lin],[rk[1]+.12,CX,7.9,1.3,CX,0,.1,-.02,out],[rk[2]-.03,CX,7.9,1.3,CX,0,.12,.0,lin],[rk[2]+.12,CX,8.2,1.4,CX,0,.3,.03,out],[rk[0],CX,8.3,1.4,CX,0,.2,.0,lin],[rk[0]+.14,CX,8.8,1.4,CX,0,.1,-.03,out],[c12,CX,8.6,1.4,CX,0,.1,.0,lin]];
const KG=[[c11-.1,GX+.6,8.8,3.4,GX,0,0,.2],[c11+.12,GX,8.6,2.7,GX,0,.25,.0,out],[day,GX,8.4,2.7,GX,0,.25,.0,lin],[day+.12,GX,7.4,2.4,GX,0,.25,-.05,out],[c14,GX,7.9,2.5,GX,0,.25,.03,lin]];
const KF=[[c12-.1,FX+1.7,5.2,5.6,FX,1.2,-.1,-.2],[c12+.32,FX+.5,5.0,5.6,FX,1.2,-.15,-.03,out],[ty,FX-.1,4.8,5.3,FX,1.2,-.15,.02,lin],[fin,FX-.4,4.4,4.9,FX,1.2,-.15,.05,lin]];
const KZ=KA.map(k=>[k[0]+fin,...k.slice(1)]);
const scenes=[[0,KA],[c2,KB],[c4,KR],[c5,KV],[c6,KP],[c11,KG],[c14,'tape'],[c7,KS],[c8,KT],[c9,KQ],[c12,KF],[c13,KZ]];
const scn=t=>{let i=0;while(i<scenes.length-1&&t>=scenes[i+1][0])i++;return i};
const shocks=[[.05,.14],[sw,.16],[c2+.02,.22],[land,.34],[c3+.1,.10],[c4+.04,.10],[sh,.10],[rec,.05],[nc,.10],[sup,.06],[wrg,.06],[f3,.05],[day,.26],[kh,.18],[lbs+.42,.12],[tapS,.08],...rk.map(q=>[q,.10])];
//==//
/* The story clock: u = seconds since the box burst open. It runs forward, and backward for the rewind. */
const uL=land-c2;
function boxAt(op,u,show){fB.rotation.x=-op*2.25;fF.rotation.x=op*2.25;sL.rotation.z=op*2.0;sR.rotation.z=-op*2.0;
 brick.visible=show;if(!show)return;const r=pr(u,0,.42),f=pr(u,uL-.24,uL);const top=[.0,3.15,.9];let x,y,z,a,b,c;
 if(u<uL-.24){const e=out(r);x=0;y=lerp(.35,top[1],e)+.10*Math.sin(Math.max(0,u-.42)*4);z=lerp(0,top[2],e);a=.55+(1-e)*-3.2+.10*Math.sin(u*5);b=u*1.9-.9;c=.15+(1-e)*2.4}
 else{const e=f*f;x=.08*e;y=lerp(top[1],.25,e);z=lerp(top[2],1.95,e);const q=pr(u,uL-.24,uL);a=lerp(.55,0,q);b=lerp((uL-.24)*1.9-.9,.22,q);c=lerp(.15,0,q)}
 brick.position.set(x,y,z);brick.rotation.set(a,b,c)}
function bits(u){peanut.forEach((m,i)=>{m.visible=u>0&&u<2.4;const a=hash(i*2.3)*6.283,s=.5+hash(i+4)*1.5,d=u;m.position.set(Math.cos(a)*s*d*1.1,Math.max(.03,1.2+(3.6+hash(i+8)*2.4)*d-5*d*d),Math.sin(a)*s*d+.1);const k=m.position.y>.04?d:0;m.rotation.set(-1.57+k*7*hash(i),a,k*6)});
 chG.forEach((m,i)=>{const d=u-uL;m.visible=d>0;const a=hash(i*5.1)*6.283,s=.9+hash(i+6)*2.0,D=Math.min(d,.7);m.position.set(.08+Math.cos(a)*(.5+s*D),Math.max(.035,.15+(1.5+hash(i+7)*2.4)*d-6*d*d),1.95+Math.sin(a)*(.25+s*D*.8));m.rotation.set(D*9*hash(i),D*7,a)})}
function world(t,i){const K=scenes[i][1];if(K===KZ)t-=fin;const isA=[KA,KB,KR,KV,KZ].includes(K);
 A0.visible=isA;C0.visible=K===KS||K===KQ;ph.visible=deco.visible=K===KT||K===KF||K===KP;G0.visible=K===KG;gcoin.forEach(m=>m.visible=false);rowM.forEach(m=>m.visible=false);
 if(isA){bx.position.set(0,0,0);bx.rotation.set(0,0,0);bx.scale.set(1,1,1);st0.visible=false;card.visible=true;peanut.forEach(m=>m.visible=false);chG.forEach(m=>m.visible=false);flat(card,-.05,.03,1.95,.06);
  if(K===KA||K===KZ){const p=pr(t,-.20,.05),s=t>.05?Math.exp(-(t-.05)*12)*Math.cos((t-.05)*32)*.14:0;bx.position.y=(1-p*p)*4;bx.scale.set(1+s*.3,1-s,1+s*.3);bx.rotation.y=-.12+(1-p)*1.1;
   const kn=[.24].reduce((q,T)=>t>T?q+Math.exp(-(t-T)*13)*Math.sin((t-T)*52)*.085:q,0),w=kn+(t>sw+.08?.05*Math.sin(t*46)*(.4+pr(t,sw,c2)):0);bx.position.y+=Math.abs(kn)*1.3;bx.rotation.z=w;boxAt(Math.max(0,w)*.6,0,false);const a=pr(t,sw-.12,sw);st0.visible=a>0;st0.position.set(-.1,.05+(1-a*a)*2.6,-.40);st0.rotation.set(-Math.PI/2,0,.10);st0.scale.setScalar(1+(1-a)*.8);
   const h=t>.08?Math.abs(Math.sin((t-.08)*11))*Math.exp(-(t-.08)*3.2)*.45:0;flat(card,-.05,.03+h,1.95,.06+h*.25,h*.5)}
  if(K===KB){const u=t-c2;bx.rotation.y=-.12;const o=back(pr(u,0,.20));boxAt(o,u,true);bits(u);st0.visible=false;const s=u<.4?Math.exp(-u*9)*Math.sin(u*40)*.10:0;bx.scale.set(1+s,1-s,1+s)}
  if(K===KR){const e=io(pr(t,c4+.06,sh-.05)),u=lerp(c4-c2,0,e);bx.rotation.y=lerp(-.12,0,e);boxAt(cl(u/.22),u,u>.03);bits(u);if(t>sh){const s=Math.exp(-(t-sh)*12)*Math.cos((t-sh)*32)*.10;bx.scale.set(1+s*.3,1-s,1+s*.3)}st0.visible=u<.04;st0.position.set(-.1,.05,-.40);st0.rotation.set(-Math.PI/2,0,.10);st0.scale.setScalar(1)}
  if(K===KV){card.visible=false;const o=io(pr(t,s3-.02,s3+.42));boxAt(o,0,true);brick.position.set(0,lerp(.32,.62,o),0);brick.rotation.set(.12*o,.22,0);st0.visible=o<.01;st0.position.set(-.1,.05,-.40);st0.rotation.set(-Math.PI/2,0,.10);st0.scale.setScalar(1)}}
 if(K===KS){sheets.forEach(q=>{q.m.visible=true;const e=q.i<2?io(pr(t,lbs+.12,lbs+.44)):0,o=1-q.i;flat(q.m,lerp(gx(q.i)+q.ox,gx(o)+q.ox,e),.03+q.i*.003+Math.sin(e*Math.PI)*(q.i?1.1:.5),gz(q.i)+q.oz+Math.sin(e*Math.PI)*(q.i?-.25:.25),q.r+(q.i?1:-1)*e*.12)});gcoin.forEach((m,i)=>{const d=t-kh;m.visible=d>0&&t<lbs+.05;const a=hash(i*3.7)*6.283,s=1.4+hash(i+5)*3.6;m.position.set(CX+Math.cos(a)*s*d,Math.max(.05,.5+(5+hash(i+9)*3.5)*d-6.5*d*d),Math.sin(a)*s*d);m.rotation.set(d*9*(hash(i)-.3),a,d*8*(hash(i+2)-.4))})}
 if(K===KQ){const T=j=>srt-.34+j*.03;sheets.forEach(q=>{q.m.visible=true;const e=io(pr(t,T(q.i),T(q.i)+.34));flat(q.m,lerp(gx(q.i)+q.ox,gx(q.j),e),.03+q.i*.003+Math.sin(e*Math.PI)*.7,lerp(gz(q.i)+q.oz,gz(q.j),e),lerp(q.r,0,e))});rowM.forEach((m,r)=>{const a=rk[r];m.visible=t>=a;m.scale.setScalar(.8+.2*back(pr(t,a,a+.16)))})}
 if(K===KT){const p=out(pr(t,c8-.05,c8+.3)),tap=tapS;ph.position.set(FX,1.1+(1-p)*1.6,.1);ph.rotation.set(-Math.PI/2+.45,(1-p)*-2.4+.05*Math.sin(t*3),lerp(-.5,.03,p));screen(t<tap?0:1,t>=tap&&t<tap+.4?(t-tap)/.4:null)}
 if(K===KP){const p=out(pr(t,c6-.05,c6+.3));ph.position.set(FX,1.1+(1-p)*1.6,.1);ph.rotation.set(-Math.PI/2+.45,(1-p)*2.4+.05*Math.sin(t*3),lerp(.5,-.03,p));const T=t<pkk?sup:wrg;if(t<frm)claimS(t<pkk?0:1,t>=T?1:0,t>=T&&t<T+.35?(t-T)/.35:null);else claimS(2,(t>f1)+(t>f2)+(t>f3),null)}
 if(K===KG){const p=pr(t,c11-.04,c11+.2),l=t>day?Math.exp(-(t-day)*9)*Math.cos((t-day)*28)*.05:0;flat(cal,0,.05+(1-p*p)*4.2,.05,lerp(.9,.03,p)+l,(1-p)*-.7)}
 if(K===KF){const p=out(pr(t,c12-.05,c12+.4));ph.position.set(FX,1.25+(1-p)*1.2,.1);ph.rotation.set(-Math.PI/2+.5,(1-p)*2.4+.06*Math.sin(t*2),lerp(.5,.03,p));screen(1,null)}
}
/* ---------- captions ---------- */
const C=[];const cap=(n,arr,e=.05)=>arr.forEach(([o,txt],i)=>C.push({s:at(n,o)-.05,e:i<arr.length-1?at(n,arr[i+1][0])-.05:end(n)+e,txt,f:n[0]==='w'}));
cap('m11',[[0,'*PAISA* wapas'],[.62,'*MIL SAKTA* hai!']]);C[C.length-1].e=c4;
cap('m12',[[.50,'*KHOLNE SE* pehle'],[1.26,'*VIDEO* chalu karo']]);
cap('m4',[[0,'*LABEL* dikhao'],[.58,'phir *KHOLO*'],[1.36,'*BINA CUT!*']],.12);
cap('a11',[[.66,'panel mein'],[1.20,'*SUPPORT* kholo'],[1.80,'*WRONG* product']],.05);
cap('a12',[[.62,'*VIDEO* daalo'],[1.10,'aur *PHOTO*']]);C[C.length-1].e=c11;
cap('w4',[[0,'aur *GALTI*'],[.64,'*MERI* ho toh?']]);
cap('m15',[[.94,'*LABEL* badla'],[1.60,'toh *PARCEL* badla!']]);
cap('m17',[[0,'saari *KURTI* saath'],[.94,'saari *SAREE* saath'],[2.04,'*GALTI KAM!*']],.1);
cap('m8',[[0,'*LINK* chahiye?'],[.80,'comment mein likho'],[1.90,'*"LINK"*']],.2);
C.sort((a,b)=>a.s-b.s).forEach((c,i)=>{if(C[i+1])c.e=Math.min(c.e,C[i+1].s)});
//==//
const hookK=t=>{rich('KURTI BHEJI THI',262,84,1);rich('*KYA AAYA?*',390,144,t>sw?1+.16*Math.exp(-(t-sw)*10):1)};
function finder(t){const a=pr(t,rec-.10,rec);if(a<=0)return;const blink=Math.floor((t-rec)*2.5)%2===0||t<rec+.3;G.save();G.globalAlpha=a;G.strokeStyle='#fff';G.lineWidth=12;G.lineCap='round';const x0=84,x1=W-84,y0=236,y1=1560,l=110;for(const[x,y,sx,sy]of[[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]]){G.beginPath();G.moveTo(x+sx*l,y);G.lineTo(x,y);G.lineTo(x,y+sy*l);G.stroke()}
 G.fillStyle='rgba(10,10,12,.72)';G.beginPath();G.roundRect(W/2-190,262,380,86,43);G.fill();if(blink){G.fillStyle='#ff1f2d';G.beginPath();G.arc(W/2-138,305,22,0,7);G.fill()}G.fillStyle='#fff';G.font='800 50px Poppins';G.textAlign='left';G.textBaseline='middle';G.fillText('REC 00:0'+Math.floor(Math.max(0,t-rec)),W/2-98,308);G.restore();
 [[rec+.18,'BAND PARCEL'],[s1+.12,'LABEL'],[s3+.1,'KHOLO']].forEach(([s,x],i)=>{const k=pop(t,s,.16);if(k<=0)return;G.save();G.translate(130,430+i*92);G.scale(k,k);G.font='800 46px Poppins';G.textBaseline='middle';const w=G.measureText(x).width+118;G.fillStyle='#0fa958';G.beginPath();G.roundRect(0,-39,w,78,39);G.fill();G.strokeStyle='#fff';G.lineWidth=9;G.lineJoin='round';G.beginPath();G.moveTo(28,0);G.lineTo(44,16);G.lineTo(72,-17);G.stroke();G.fillStyle='#fff';G.fillText(x,92,4);G.restore()})}
function overlay(t){
 G.globalAlpha=1;
 if(t>=c4&&t<sh-.04){const a=.85*(1-pr(t,sh-.2,sh-.04));G.fillStyle=`rgba(40,120,255,${.16*a})`;G.fillRect(0,0,W,H);for(let k=0;k<7;k++){const y=(hash(k+Math.floor(t*30)*3)*H);G.fillStyle=`rgba(255,255,255,${.16*a})`;G.fillRect(0,y,W,4+hash(k*7+t)*22)}}
 G.drawImage(vig,0,0);G.globalCompositeOperation='overlay';G.drawImage(grain[Math.floor(t*30)%4],0,0,W,H);G.globalCompositeOperation='source-over';
 if(t<c2)hookK(t);if(t>=c13+.14)hookK(t-fin);
 if(t>=c5&&t<rec-.12){const k=pop(t,c5,.16);G.save();G.translate(W/2,470);G.scale(k,k);G.font='900 50px Poppins';G.textAlign='center';G.textBaseline='middle';G.fillStyle='#ffd91a';G.strokeStyle='#0b0b0d';G.lineWidth=8;G.beginPath();G.roundRect(-370,-42,740,84,42);G.stroke();G.fill();G.fillStyle='#0b0b0d';G.fillText('Aage FREE tool dikhaunga',0,4);G.restore()}
 const ttl=(a,b,x,z=112,y=335)=>{if(t>=a&&t<b)rich(x,y,z,1+.7*Math.exp(-(t-a)*15))};
 ttl(at('w11',1.16),c3,'*EENT* AAYI!',138);
 ttl(c4+.06,sh+.04,'BAS *3 KAAM*',122);ttl(sh+.04,rec-.10,'*STEP 1*',170);
 if(t>=c3&&t<c4)note('yeh ek example hai',300,pr(t,c3,c3+.12));
 finder(t<c6?t:0);
 ttl(c6+.06,frm,'*STEP 2*',150);ttl(frm,c11,'*STEP 3*',150);if(t>=c6+.2&&t<c11)note('samjhane ke liye banayi screen',232,pr(t,c6+.2,c6+.35));
 ttl(day-.10,c14,'*7 DIN* KE ANDAR',98);if(t>=c11+.15&&t<c14)note('Meesho return policy · apna panel check karo',1455,pr(t,c11+.15,c11+.3));
 ttl(kh-.12,lbs,'KHARCHA *AAPKA!*',84);ttl(c8+.08,tapS,'*FREE* TOOL',138);ttl(tapS,c12,'*SORT BY SKU*',108);
 for(const c of C)if(t>=c.s&&t<c.e){const n=c.txt.replace(/\*/g,'').length;rich(c.txt,1400,n<13?128:n<15?100:n<17?90:80,.78+.22*pop(t,c.s,.12),c.f)}
 if(t>=c12+.16&&t<c13){rich('*FREE* label tool',300,98,pop(t,c12+.16));bubble(t);note('bio mein bhi link hai',392,pr(t,c12+.5,c12+.7))}
 const fl=(s,d,a,c='255,255,255')=>{if(t>=s&&t<s+d){G.fillStyle=`rgba(${c},${a*(1-(t-s)/d)})`;G.fillRect(0,0,W,H)}};fl(sw,.08,.3);fl(c2,.12,.9);fl(land,.12,.7);fl(kh,.1,.5);fl(day,.12,.7);fl(rec,.08,.35);
}
function base(t,i,n=1){const k=scenes[i][1];
 if(k==='tape'){const d=t-c14;return clip(tape,d*30,1.03+.10*d+.4*Math.exp(-d*13)+(t>at('w4',.64)?.16*(1-Math.exp(-(t-at('w4',.64))*20)):0),.42)}
 for(let j=0;j<n;j++){const q=t+j/n/60;setCam(q,k);world(q,i);ren.render(sc,cam);G.globalAlpha=1/(j+1);G.drawImage(ren.domElement,0,0)}G.globalAlpha=1}
const TR=[[c6,.24,'whipL'],[c11,.22,'spin'],[c14,.24,'zoom'],[c7,.28,'wipe'],[c8,.24,'whipL'],[c9,.22,'whipL'],[c12,.24,'zoom'],[c13,.26,'whipU']];
const hot=[[-1,.9],[sw-.15,sw+.2],[c2,c2+.5],[land-.3,land+.5],[c4,sh+.1],[kh,kh+.6],[srt-.4,srt+.2],[lbs,lbs+.5]];
window.frame=(t,blur=true)=>{t=cl(t,0,fin-.001);G.globalAlpha=1;const tr=TR.find(q=>t>=q[0]&&t<q[0]+q[1]);if(tr)trans(t,tr);else{const i=scn(t),K=scenes[i][1];let n=1;if(blur&&Array.isArray(K)){const a=pose(t,K),b=pose(t+1/60,K);const mv=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])+Math.hypot(a[3]-b[3],a[4]-b[4],a[5]-b[5])+Math.abs(a[6]-b[6])*3;n=mv>.3?6:mv>.1?4:mv>.045?3:1;if(n<3&&hot.some(h=>t>h[0]&&t<h[1]))n=3}base(t,i,n)}overlay(t);return o.toDataURL('image/jpeg',.93)};
window.meta={total:fin,sw,c2,land,c3,c4,sh,c5,rec,s1,s3,nc,c6,sup,pkk,wrg,frm,f1,f2,f3,c11,day,c14,c7,kh,lbs,c8,tapS,c9,srt,rk0:rk[0],rk1:rk[1],rk2:rk[2],c12,ty,c13};window.ready=1;