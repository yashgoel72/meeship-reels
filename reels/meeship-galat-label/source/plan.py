import json,wave,sys
T={'m1':2,'w1':2,'m2':0,'n2':1,'w2':0,'m3':1,'w3':0,'m4':2,'w4':0,'m5':2,'m6':2,'w5':2,'m7':0,'m8':2}
G={'m1':.05,'w1':.06,'m2':.06,'n2':.32,'w2':.06,'m3':.08,'w3':.10,'m4':.08,'w4':.10,'m5':.12,'m6':.08,'w5':.08,'m7':.08,'m8':.08}
t=0;L={}
for n in G:
    w=wave.open(f'vo/{n}_{T[n]}.wav');d=w.getnframes()/48000;t+=G[n];L[n]=[round(t,3),round(t+d,3),T[n]];t+=d
L['END']=round(t+.6,2);json.dump(L,open('tl.json','w'));open('tl.js','w').write('const TL='+json.dumps(L));print(L)
