import numpy as np,subprocess,re,sys
SR=48000;END=26.56/1.08+1.2;N=int(END*SR);K='/tmp/kit/';X=lambda t:t/1.08
def rd(f,af='anull'):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af',af,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
fit=lambda x:np.pad(x,((0,max(0,N-len(x))),(0,0)))[:N]
v=fit(rd('vo.wav','highpass=f=90:p=2,equalizer=f=260:t=q:w=0.9:g=-2,equalizer=f=3400:t=q:w=0.8:g=3,acompressor=threshold=0.09:ratio=2.5:attack=6:release=90'));r=np.abs(v[:,0]);lv=np.sqrt((v[r>.02]**2).mean());v*=.13/lv
m=fit(rd(K+'mus/playful-keys.m4a'));m*=.13*10**(-18/20)/np.sqrt((m**2).mean());t=np.arange(N)/SR
m*=(np.clip(t/.02,0,1)*np.clip((END-t)/.8,0,1))[:,None];env=np.convolve(np.abs(v[:,0]),np.ones(9600)/9600,'same');m*=(1-.35*np.clip(env/.05,0,1))[:,None]
x=np.zeros((N,2),np.float32);ON={'1105':.24,'2356':.04,'2150':.12,'2369':.12}
def fx(f,at,db):
    s=rd(K+f'sfx/{f}.mp3');i=max(0,int((at-ON[f])*SR));s=s[:N-i];x[i:i+len(s)]+=s/np.abs(s).max()*10**(db/20)
for c in [3.74,5.92,16.82,20.14,23.86]:fx('1105',X(c),-18)
for c in [2.68,11.98,25.28]:fx('2356',X(c),-11)
for c in [9.15,14.1,21.2]:fx('2150',X(c),-15)
def out(z,f):
    g=0
    for _ in range(4):
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','48000','-ac','2','-i','-','-af',f'volume={g}dB,alimiter=limit=0.84:level=false:attack=2:release=60',f],input=z.astype(np.float32).tobytes(),check=True)
        q=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',q)[-1]);g+=-14-I
    print(f,I,re.findall(r'Peak:\s+(\S+)',q)[-1])
out(v+m+x,'mix.wav');out(v+x,'mixn.wav')
