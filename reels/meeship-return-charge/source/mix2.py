import numpy as np,subprocess,json,re
SR=48000;TL=json.load(open('tl.json'));N=int(TL['END']*SR)
def rd(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float32)
def lvl(x):
    k=np.sqrt((x[:len(x)//2400*2400,0].reshape(-1,2400)**2).mean(1));return np.sqrt((k[k>k.max()*.25]**2).mean())
v=np.zeros((N,2),np.float32);T=.115
for l in TL['L']:
    x=rd(f"vo/{l['n']}_{l['k']}.wav");g=min(T/lvl(x),.8/np.abs(x).max());i=int(l['a']*SR);v[i:i+len(x)]+=x*g
def ff(x,af):
    y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',af,'-f','f32le','-ar',str(SR),'-ac','2','-'],input=x.tobytes(),capture_output=True,check=True).stdout,np.float32).reshape(-1,2);return np.pad(y,((0,max(0,N-len(y))),(0,0)))[:N].copy()
v=ff(v,'highpass=f=90:p=2,equalizer=f=260:t=q:w=0.9:g=-2,equalizer=f=3400:t=q:w=0.8:g=3.5,acompressor=threshold=0.09:ratio=2.5:attack=6:release=90:makeup=1.4')
m=rd('mus/playful-keys.m4a');m=np.pad(m,((0,max(0,N-len(m))),(0,0)))[:N].copy();m*=T*10**(-17/20)/np.sqrt((m**2).mean());t=np.arange(N)/SR
end=TL['L'][-1]['b'];m*=(np.clip(t/.02,0,1)*np.clip((TL['END']-t)/.8,0,1)*(1+1.2*np.clip((t-end)/.8,0,1)))[:,None]
env=np.convolve(np.abs(v[:,0]),np.ones(9600)/9600,'same');m*=(1-.35*np.clip(env/.05,0,1))[:,None].astype(np.float32)
x=np.zeros((N,2),np.float32);ON={'1105':.24,'2356':.04,'2150':.12,'2369':.12}
def fx(f,at,db):
    s=rd(f'sfx/{f}.mp3');i=max(0,int((at-ON[f])*SR));s=s[:N-i];x[i:i+len(s)]+=s/np.abs(s).max()*10**(db/20)
A={l['n']:l for l in TL['L']};at=lambda n,f:A[n]['a']+(A[n]['b']-A[n]['a'])*f
W=lambda n,i:A[n]['w'][i][1]
for n in ['m2','m4','m5','m6','m7','m8']:fx('1105',A[n]['a']+.02,-17)
for c in [.3,W('m2',1)+.07,W('m7',1)+.05,W('m8',7)+.4]:fx('2356',c,-10)
for c in [W('m1',5)-.03,W('m3',4)+.06,W('m4',4)-.2,W('m4',4)-.04,W('m5',2)]:fx('2150',c,-12 if c==W('m3',4)+.06 else -15)
for c in [W('m6',5),W('m7',3)+.65]:fx('2369',c,-21)
def go(g):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',f'volume={g}dB,alimiter=limit=0.84:level=false:attack=2:release=60','-c:a','pcm_s16le','mix.wav'],input=(v+m+x).astype(np.float32).tobytes(),check=True)
    q=subprocess.run(['ffmpeg','-hide_banner','-i','mix.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    print(g,re.findall(r'I:\s+(-?[\d.]+) LUFS',q)[-1],re.findall(r'Peak:\s+(\S+)',q)[-1]);return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',q)[-1])
g=0
for _ in range(4):
    I=go(g)
    if abs(I+14.5)<.2:break
    g+=-14.5-I
