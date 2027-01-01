import json,sys,subprocess,wave,numpy as np
v=sys.argv[1];SR=48000
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'el/{v}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
S=[]
for l in open(f'el/words_{v}.txt'):
    n,r=l.strip().split(' ',1);S.append((n,[(p.split()[0],float(p.split()[1]),float(p.split()[2])) for p in r.split('|')]))
rms=lambda i:np.sqrt((x[i:i+480]**2).mean())
G=dict(m1=.08,m2=.12,m3=.14,m4=.2,m5=.16,m6=.18,m7=.18,m8=.12);t=0;L=[]
for q,(n,w) in enumerate(S):
    # cut at the quietest point between lines, then trim silence
    lo=0 if q==0 else S[q-1][1][-1][1]+.1;hi=len(x)/SR if q==len(S)-1 else S[q+1][1][0][1]+.05
    def cut(a,b):
        c=range(int(a*SR),max(int(b*SR)-480,int(a*SR)+1),240);return min(c,key=rms)/SR
    a=0 if q==0 else cut(S[q-1][1][-1][2]-.1,w[0][1]+.02);b=len(x)/SR if q==len(S)-1 else cut(w[-1][2]-.1,S[q+1][1][0][1]+.02)
    y=x[int(a*SR):int(b*SR)].copy();e=np.convolve(np.abs(y),np.ones(480)/480,'same');i=np.where(e>e.max()*.02)[0];s0=max(i[0]-900,0);s1=min(i[-1]+1900,len(y));y=y[s0:s1];y[:240]*=np.linspace(0,1,240);y[-1200:]*=np.linspace(1,0,1200)
    f=wave.open(f'vo/{n}_{v}.wav','wb');f.setparams((1,2,SR,0,'NONE',''));f.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes());f.close()
    A=t+G[n];o=A-a-s0/SR;B=A+len(y)/SR
    L.append(dict(n=n,k=v,a=round(A,3),b=round(B,3),w=[[z[0],round(max(A,z[1]+o),3)] for z in w]));t=B
json.dump(dict(L=L,END=round(t+1.15,2)),open('tl.json','w'),ensure_ascii=False);open('tl.js','w').write('const TL='+open('tl.json').read())
for l in L:print(l['n'],l['a'],l['b'],[z[1] for z in l['w']])
print(t+1.15);d=L[3]['w'][2][1];print('drop',d,'bpm',round(960/d,3))
