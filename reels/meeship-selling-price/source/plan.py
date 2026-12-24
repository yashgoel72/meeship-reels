import json,wave
T={'m1':4,'w1':2,'m2':0,'n2':2,'w2':0,'a1':2,'m3':0,'w4':0,'m6':1,'w5':4,'m7':2,'m8':1}
G={'m1':.05,'w1':.06,'m2':.06,'n2':.48,'w2':.26,'a1':.12,'m3':.10,'w4':.08,'m6':.22,'w5':.10,'m7':.07,'m8':.08}
t=0;L={}
for n in G:
    w=wave.open(f'vo/{n}_{T[n]}.wav');d=w.getnframes()/48000;t+=G[n];L[n]=[round(t,3),round(t+d,3),T[n]];t+=d
L['END']=round(t+.5,2);json.dump(L,open('tl.json','w'));print(L)
