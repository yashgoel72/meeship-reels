import json,wave
T={'m1':1,'w1':0,'m2':0,'m3':4,'m4':0,'w2':2,'m5':1,'m6':0,'m7':1,'m8':2}
G={'m1':.05,'w1':.10,'m2':.12,'m3':.14,'m4':.14,'w2':.42,'m5':.12,'m6':.42,'m7':.10,'m8':.22}
t=0;L={}
for n in G:
    w=wave.open(f'vo/{n}_{T[n]}.wav');d=w.getnframes()/48000;t+=G[n];L[n]=[round(t,3),round(t+d,3),T[n]];t+=d
L['END']=round(t+.5,2);json.dump(L,open('tl.json','w'));print(L)
