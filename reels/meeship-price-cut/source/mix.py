import numpy as np,subprocess,json,wave
SR=48000;TL=json.load(open('tl.json'));L=TL['END'];N=int(L*SR)
def rd(f,ss=0):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(ss),'-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
def lvl(x): # gated loudness of the spoken part
    k=np.sqrt((x[:len(x)//2400*2400,0].reshape(-1,2400)**2).mean(1));return np.sqrt((k[k>k.max()*.25]**2).mean())
v=np.zeros((N,2));T=.115;MUS=-6
for n,(a,b,k) in ((n,x) for n,x in TL.items() if n!='END'):
    x=rd(f'vo/{n}_{k}.wav');g=min(T/lvl(x),.80/np.abs(x).max());print(n,'gain dB %.1f'%(20*np.log10(g)),'lvl %.3f'%(lvl(x)*g),'pk %.2f'%(np.abs(x).max()*g));i=int(a*SR);v[i:i+len(x)]+=x[:N-i]*g
c=lambda n,o=0:TL[n][0]+o
M=json.load(open('meta.json'))
def ff(x,af):
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',af,'-f','f32le','-ar',str(SR),'-ac','2','-'],input=x.astype(np.float32).tobytes(),capture_output=True,check=True).stdout
    y=np.frombuffer(r,np.float32).reshape(-1,2).astype(float);return np.pad(y,((0,max(0,N-len(y))),(0,0)))[:N]
v=ff(v,'highpass=f=95:p=2,equalizer=f=260:t=q:w=0.9:g=-2,equalizer=f=1700:t=q:w=0.9:g=1.5,equalizer=f=3400:t=q:w=0.8:g=5,acompressor=threshold=0.09:ratio=3:attack=6:release=90:makeup=1.6')
B=60/130;big=M['big'];ss=.216+B*52-big # from the full part of the track
m=rd('../lab/mus/403.mp3',ss)[:N].copy();m*=T*10**(MUS/20)/np.sqrt((m**2).mean())
def duck(m,v): # the music dips under the voice and swells back in the gaps
    r=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','/tmp/m.f32','-f','f32le','-ar',str(SR),'-ac','2','-i','/tmp/v.f32','-filter_complex','[0:a][1:a]sidechaincompress=threshold=0.05:ratio=3:attack=15:release=200','-f','f32le','-'],capture_output=True,check=True).stdout
    y=np.frombuffer(r,np.float32).reshape(-1,2).astype(float);return np.pad(y,((0,max(0,N-len(y))),(0,0)))[:N]
m.astype(np.float32).tofile('/tmp/m.f32');v.astype(np.float32).tofile('/tmp/v.f32');m=duck(m,v)
t=np.arange(N)/SR;env=np.ones(N)
def mute(a,b):
    global env;env=env*(1-np.clip((t-a)/.04,0,1)*np.clip((b-t)/.02,0,1))
mute(M['gal']+.30,M['c2']+.02);mute(M['m28']-.10,M['b28']-.02)
env*=np.where((t>big)&(t<big+.5),1.5,1);env*=np.clip(t/.03,0,1)*np.clip((L-t)/.25,0,1);m*=env[:,None]
x=np.zeros((N,2))
ON={'1105':.24,'2151':.13,'3115':.10,'1461':.12,'2150':.12,'772':.30,'2380':.25,'1490':.62,'2367':.04,'2356':.04,'2369':.12,'2182':.06}
def fx(f,at,db):
    s=rd(f'sfx/{f}.mp3');i=int((at-ON[f])*SR);j=max(i,0);s=s[j-i:][:N-j];x[j:j+len(s)]+=s/np.abs(s).max()*10**(db/20)
E=[('2150',.12,-11),*[('2151',.02+i*.05,-20) for i in range(5)],('1461',M['sw']-.1,-18),('2150',M['sw']+.1,-9),*[('2151',M['dbl']+.06+i*.034,-19) for i in range(10)],('2150',M['dbl']+.4,-12),
('3115',c('w1')-.05,-19),('772',M['gal'],-11),('2380',M['gal'],-13),('1490',M['c2']+.05,-19),('1461',M['s2']-.05,-19),('2150',M['s2']+.16,-10),('772',big,-8),('2150',big,-9),('2369',big+.1,-17),
('2380',M['c3'],-20),('1105',M['c4'],-15),('2150',M['c4']+.3,-12),('2356',M['tap'],-9),('2380',M['tap']+.3,-19),('1461',M['c6'],-19),
*[('2369',M['m30']+i*.11,-22) for i in range(6)],('2150',M['m30']+.66,-15),*[('2369',M['m11']+.05+i*.11,-22) for i in range(3)],('2150',M['m11']+.38,-12),('2380',M['m11']+.1,-19),
('1105',M['c9'],-17),*[('2151',M['c9']+i*.04,-20) for i in range(5)],*[('2151',M['m28']+i*.03,-18) for i in range(10)],('772',M['b28'],-8),('2150',M['b28'],-8),('2150',M['w3x'],-13),('3115',M['w3x'],-19),
('1490',M['c10']+.05,-19),('2356',M['tp2'],-9),('2367',M['tp2']+.3,-20),('1461',M['c12'],-18),*[('2356',M['ty']+i*.065,-15) for i in range(4)],('2182',M['ty']+.3,-18),('3115',M['c13'],-18)]
for e in E:fx(*e)
import re
def out(g):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',f'volume={g}dB,aresample=192000,alimiter=limit=0.79:level=false:attack=2:release=60,aresample=48000','-c:a','pcm_s16le','mix.wav'],input=(v+m+x).astype(np.float32).tobytes(),check=True)
    r=lambda *a:subprocess.run(['ffmpeg','-hide_banner',*a,'-i','mix.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    I=[float(re.findall(r'I:\s+(-?[\d.]+) LUFS',q)[-1]) for q in(r(),r('-t','3'))];print('gain',round(g,2),'LUFS',I,'peak',re.findall(r'Peak:\s+(\S+)',r())[-1]);return I[0]
g=0.
for _ in range(4):
    I=out(g)
    if abs(I+12.8)<.15:break
    g+=-12.8-I
sv=lambda n,a:(wv:=wave.open(n,'wb'),wv.setparams((2,2,SR,0,'NONE','')),wv.writeframes((np.clip(a,-1,1)*32767).astype(np.int16).tobytes()),wv.close())
sv('/tmp/mv.wav',v);sv('/tmp/mm.wav',m)
vr=np.sqrt((v**2).mean());print('voice over music dB',round(20*np.log10(vr/np.sqrt((m**2).mean())),1))
