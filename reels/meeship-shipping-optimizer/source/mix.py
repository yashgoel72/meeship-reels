import numpy as np,subprocess,json,wave
SR=48000;TL=json.load(open('tl.json'));L=TL['END'];N=int(L*SR)
def rd(f,ss=0):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(ss),'-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
def lvl(x): # gated loudness of the spoken part
    k=np.sqrt((x[:len(x)//2400*2400,0].reshape(-1,2400)**2).mean(1));return np.sqrt((k[k>k.max()*.25]**2).mean())
v=np.zeros((N,2));T=.115
for n,(a,b,k) in ((n,x) for n,x in TL.items() if n!='END'):
    x=rd(f'vo/{n}_{k}.wav');g=min(T/lvl(x),.80/np.abs(x).max());print(n,'gain dB %.1f'%(20*np.log10(g)),'lvl %.3f'%(lvl(x)*g),'pk %.2f'%(np.abs(x).max()*g));i=int(a*SR);v[i:i+len(x)]+=x[:N-i]*g
c=lambda n,o=0:TL[n][0]+o
rev=c('n2',.42);off=36+(.023-0)%(2/3) # song beat 0.023+k*2/3
off=.023+2/3*36-rev+2/3*12
m=rd('mus/768.mp3',off)[:N].copy();m*=T*10**(-13/20)/np.sqrt((m**2).mean())
t=np.arange(N)/SR
env=np.ones(N)
s=np.abs(v[:,0]);w=2400;act=np.convolve(np.repeat(s[:N//w*w].reshape(-1,w).max(1)>.03,w).astype(float),np.ones(9600)/9600,'same');act=np.pad(act,(0,N-len(act)))
env*=1+.7*(1-act)                                   # a little fuller between lines
a,b=c('m2',.4),c('n2',.0);env*=1-np.clip((t-a)/.05,0,1)*np.clip((rev-t)/.05,0,1) # quiet before the answer
env*=np.clip(t/.05,0,1)*np.clip((L-t)/.8,0,1);m*=env[:,None]
x=np.zeros((N,2))
def fx(f,at,lead,db):
    s=rd(f'sfx/{f}.mp3');i=int((at-lead)*SR);j=max(i,0);s=s[j-i:][:N-j];x[j:j+len(s)]+=s/np.abs(s).max()*10**(db/20)
for f,at,l,db in [('2356',c('m1',1.95),.04,-20),('2380',c('m2',-.06),.25,-17),('2150',rev,.12,-13),('2367',rev+.05,.04,-20),('3115',c('m3',.05),.10,-24),('2369',c('m4',0),.12,-22),
 ('2151',c('m4',.75),.13,-20),('2356',c('m4',1.75),.04,-19),('2356',c('m6',.2),.04,-19),('3115',c('m6',1.0),.10,-24),('2367',c('m6',1.62),.04,-22),('2151',c('n7',.95),.13,-22),('2150',c('m8',1.15),.12,-16),('2367',c('m8',1.2),.04,-20),('3115',c('m9',.05),.10,-24),('2356',c('m9',.95),.04,-20)]:fx(f,at,l,db)
mix=v+m+x;print('raw peak',np.abs(mix).max())
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','volume=3.8dB,alimiter=limit=0.80:level=false:attack=3:release=80','-c:a','pcm_s16le','mix.wav'],input=mix.astype(np.float32).tobytes(),check=True)
