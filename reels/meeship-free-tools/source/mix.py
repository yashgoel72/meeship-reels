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
B=60/130;big=M['t55'];ss=.216+B*84-big # from the full part of the track
m=rd('../lab/mus/403.mp3',ss)[:N].copy();m*=T*10**(MUS/20)/np.sqrt((m**2).mean())
def duck(m,v): # the music dips under the voice and swells back in the gaps
    r=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','/tmp/m.f32','-f','f32le','-ar',str(SR),'-ac','2','-i','/tmp/v.f32','-filter_complex','[0:a][1:a]sidechaincompress=threshold=0.05:ratio=3:attack=15:release=200','-f','f32le','-'],capture_output=True,check=True).stdout
    y=np.frombuffer(r,np.float32).reshape(-1,2).astype(float);return np.pad(y,((0,max(0,N-len(y))),(0,0)))[:N]
m.astype(np.float32).tofile('/tmp/m.f32');v.astype(np.float32).tofile('/tmp/v.f32');m=duck(m,v)
t=np.arange(N)/SR;env=np.ones(N)
def mute(a,b):
    global env;env=env*(1-np.clip((t-a)/.04,0,1)*np.clip((b-t)/.02,0,1))
mute(M['gal']+.30,M['c2']+.02);mute(M['t55']-.22,M['t55']-.02)
env*=np.where((t>big)&(t<big+.5),1.5,1);env*=np.clip(t/.03,0,1)*np.clip((L-t)/.25,0,1);m*=env[:,None]
x=np.zeros((N,2))
ON={'1105':.24,'2151':.13,'3115':.10,'1461':.12,'2150':.12,'772':.30,'2380':.25,'1490':.62,'2367':.04,'2356':.04,'2369':.12,'2182':.06}
def fx(f,at,db):
    s=rd(f'sfx/{f}.mp3');i=int((at-ON[f])*SR);j=max(i,0);s=s[j-i:][:N-j];x[j:j+len(s)]+=s/np.abs(s).max()*10**(db/20)
E=[*[('2151',.05+o-.10,-14) for o in (.56,.96,1.32,1.66)],('1461',.05+2.16,-18),('2150',.05+2.30,-12),('2150',.12,-11),('2150',.22,-13),('3115',M['w1c'],-19),('2380',M['w1c']+.05,-21),('772',M['gal'],-11),('2380',M['gal'],-13),
('1490',M['c2']+.05,-19),('772',M['zero'],-9),('2150',M['zero'],-9),('2369',M['zero']+.1,-17),('1461',M['ch4']+.05,-18),('2150',M['ch4']+.24,-13),
('1105',M['cA'],-18),('2356',M['tap'],-10),('1461',M['cP'],-18),('2151',M['cP']+.08,-14),('3115',M['cS'],-18),('2151',M['cS']+.1,-13),('772',M['s10'],-11),('2150',M['s10'],-9),
('1105',M['cB'],-18),('2356',M['rk']-.1,-14),('2356',M['rk']+.02,-14),('2150',M['res'],-10),('2367',M['res']+.05,-16),
('1461',M['cC'],-17),('3115',M['cG'],-18),*[('2151',M['fl0']+i*.09,-15) for i in range(6)],('2150',M['fl0']+.5,-10),('2182',M['fl0']+.55,-18),
('1490',M['c4'],-19),('2150',M['c4']+.24,-12),('1461',M['cD'],-18),('2150',M['dB']+.06,-11),('2150',M['t147'],-9),('2380',M['t147']+.03,-19),
('1461',M['t55']-.2,-17),('772',M['t55'],-8),('2150',M['t55'],-8),('2369',M['t55']+.1,-16),('3115',M['cW'],-19),('1461',M['cFr'],-18),('1105',M['fl4']+.05,-19),('2150',M['fl4']+.22,-11),
('2367',M['sv'],-13),('2150',M['sv'],-13),('1105',M['snd'],-15),('1461',M['cT'],-19),*[('2356',M['ty']+i*.06,-15) for i in range(4)],('2182',M['ty']+.28,-18),('3115',M['c13'],-18)]
for e in E:fx(*e)
import re
def out(g):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',f'volume={g}dB,aresample=192000,alimiter=limit=0.79:level=false:attack=2:release=60,aresample=48000','-c:a','pcm_s16le','mix.wav'],input=(v+m+x).astype(np.float32).tobytes(),check=True)
    r=lambda *a:subprocess.run(['ffmpeg','-hide_banner','-nostats',*a,'-i','mix.wav','-af','ebur128=peak=true:framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr
    I=[float(re.findall(r'I:\s+(-?[\d.]+) LUFS',q)[-1]) for q in(r(),r('-t','3'))];print('gain',round(g,2),'LUFS',I,'peak',re.findall(r'Peak:\s+(\S+)',r())[-1]);return I[0]
g=0.
for _ in range(4):
    I=out(g)
    if abs(I+12.8)<.15:break
    g+=-12.8-I
sv=lambda n,a:(wv:=wave.open(n,'wb'),wv.setparams((2,2,SR,0,'NONE','')),wv.writeframes((np.clip(a,-1,1)*32767).astype(np.int16).tobytes()),wv.close())
sv('/tmp/mv.wav',v);sv('/tmp/mm.wav',m)
vr=np.sqrt((v**2).mean());print('voice over music dB',round(20*np.log10(vr/np.sqrt((m**2).mean())),1))
